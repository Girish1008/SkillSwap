import { prisma } from '../../config/prisma.js';
import { ApiError } from '../../utils/apiError.js';
import { z } from 'zod';
import { createSwapRequestSchema } from './swapRequests.validation.js';
import { areSkillsMatching } from '../matches/matches.matcher.js';

type CreateSwapRequestInput = z.infer<typeof createSwapRequestSchema>;

export class SwapRequestsService {
  async createSwapRequest(requesterId: string, input: CreateSwapRequestInput) {
    if (requesterId === input.recipientId) {
      throw ApiError.badRequest('You cannot send a swap request to yourself.');
    }

    const [requester, recipient] = await Promise.all([
      prisma.user.findUnique({
        where: { id: requesterId },
        include: {
          skillsTeach: { include: { skill: true } },
          skillsLearn: { include: { skill: true } }
        }
      }),
      prisma.user.findUnique({
        where: { id: input.recipientId },
        include: {
          skillsTeach: { include: { skill: true } },
          skillsLearn: { include: { skill: true } }
        }
      })
    ]);

    if (!requester || !recipient) {
      throw ApiError.notFound('Requester or recipient student not found.');
    }

    // Validate reciprocal compatibility:
    // 1. Requester must teach offeredSkill
    const requesterCanTeach = requester.skillsTeach.some(st =>
      areSkillsMatching(st.skill.name, input.offeredSkill)
    );
    if (!requesterCanTeach) {
      throw ApiError.badRequest(`You do not have "${input.offeredSkill}" listed in your skills you can teach.`);
    }

    // 2. Recipient must teach requestedSkill
    const recipientCanTeach = recipient.skillsTeach.some(st =>
      areSkillsMatching(st.skill.name, input.requestedSkill)
    );
    if (!recipientCanTeach) {
      throw ApiError.badRequest(`${recipient.name} does not have "${input.requestedSkill}" listed in skills they teach.`);
    }

    // 3. Recipient should want to learn offeredSkill (or general compatibility)
    const recipientWantsToLearn = recipient.skillsLearn.some(sl =>
      areSkillsMatching(sl.skill.name, input.offeredSkill)
    );
    if (!recipientWantsToLearn) {
      throw ApiError.badRequest(
        `Reciprocal compatibility check failed: ${recipient.name} has not listed "${input.offeredSkill}" in their learning wishlist.`
      );
    }

    // Check for duplicate pending swap requests
    const duplicate = await prisma.swapRequest.findFirst({
      where: {
        requesterId,
        recipientId: input.recipientId,
        offeredSkill: { equals: input.offeredSkill.trim(), mode: 'insensitive' },
        requestedSkill: { equals: input.requestedSkill.trim(), mode: 'insensitive' },
        status: 'PENDING'
      }
    });

    if (duplicate) {
      throw ApiError.conflict('An active pending reciprocal swap request already exists with this student for these skills.');
    }

    const swapRequest = await prisma.$transaction(async tx => {
      const newReq = await tx.swapRequest.create({
        data: {
          requesterId,
          recipientId: input.recipientId,
          offeredSkill: input.offeredSkill.trim(),
          requestedSkill: input.requestedSkill.trim(),
          message: input.message?.trim(),
          preferredTime: input.preferredTime.trim(),
          preferredMode: input.preferredMode,
          status: 'PENDING'
        },
        include: {
          requester: {
            select: { id: true, name: true, avatar: true, college: true, city: true }
          },
          recipient: {
            select: { id: true, name: true, avatar: true, college: true, city: true }
          }
        }
      });

      // Send in-app notification to recipient
      await tx.notification.create({
        data: {
          studentId: input.recipientId,
          title: `🔄 New Skill Swap Request from ${requester.name}`,
          description: `Wants to swap: Offers "${input.offeredSkill}" in exchange for your "${input.requestedSkill}" expertise.`,
          type: 'SWAP_REQUEST_RECEIVED',
          link: '/requests'
        }
      });

      return newReq;
    });

    return swapRequest;
  }

  async getSwapRequests(userId: string, type: 'all' | 'sent' | 'received' = 'all') {
    const where =
      type === 'sent'
        ? { requesterId: userId }
        : type === 'received'
        ? { recipientId: userId }
        : { OR: [{ requesterId: userId }, { recipientId: userId }] };

    return prisma.swapRequest.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        requester: {
          select: { id: true, name: true, avatar: true, college: true, city: true }
        },
        recipient: {
          select: { id: true, name: true, avatar: true, college: true, city: true }
        }
      }
    });
  }

  async acceptSwapRequest(userId: string, requestId: string) {
    const request = await prisma.swapRequest.findUnique({
      where: { id: requestId },
      include: { requester: true, recipient: true }
    });

    if (!request) {
      throw ApiError.notFound('Swap request not found');
    }

    if (request.recipientId !== userId) {
      throw ApiError.forbidden('Only the recipient can accept this swap request.');
    }

    if (request.status !== 'PENDING') {
      throw ApiError.badRequest(`Cannot accept a swap request with status ${request.status}`);
    }

    return prisma.$transaction(async tx => {
      const updated = await tx.swapRequest.update({
        where: { id: requestId },
        data: { status: 'ACCEPTED' }
      });

      // Automatically create confirmed session
      const newSession = await tx.session.create({
        data: {
          swapRequestId: request.id,
          studentAId: request.recipientId,
          studentBId: request.requesterId,
          skill: `${request.requestedSkill} ⟷ ${request.offeredSkill}`,
          date: 'Next Weekend',
          time: request.proposedNewTime || request.preferredTime,
          durationMinutes: 60,
          mode: request.preferredMode,
          locationOrLink:
            request.preferredMode === 'ONLINE'
              ? 'https://meet.google.com/skillswap-session'
              : `${request.recipient.college} Campus Center`,
          status: 'CONFIRMED'
        }
      });

      // Notify requester
      await tx.notification.create({
        data: {
          studentId: request.requesterId,
          title: `🤝 Skill Swap Confirmed with ${request.recipient.name}!`,
          description: `Your reciprocal swap for ${request.requestedSkill} and ${request.offeredSkill} is scheduled.`,
          type: 'SWAP_REQUEST_ACCEPTED',
          link: '/sessions'
        }
      });

      return { request: updated, session: newSession };
    });
  }

  async declineSwapRequest(userId: string, requestId: string) {
    const request = await prisma.swapRequest.findUnique({
      where: { id: requestId },
      include: { recipient: true }
    });

    if (!request) {
      throw ApiError.notFound('Swap request not found');
    }

    if (request.recipientId !== userId) {
      throw ApiError.forbidden('Only the recipient can decline this swap request.');
    }

    if (request.status !== 'PENDING') {
      throw ApiError.badRequest(`Cannot decline a request that is ${request.status}`);
    }

    const updated = await prisma.swapRequest.update({
      where: { id: requestId },
      data: { status: 'DECLINED' }
    });

    await prisma.notification.create({
      data: {
        studentId: request.requesterId,
        title: `Swap Request Update`,
        description: `${request.recipient.name} was unable to accept your swap request for ${request.requestedSkill}.`,
        type: 'SWAP_REQUEST_DECLINED',
        link: '/requests'
      }
    });

    return updated;
  }

  async cancelSwapRequest(userId: string, requestId: string) {
    const request = await prisma.swapRequest.findUnique({
      where: { id: requestId }
    });

    if (!request) {
      throw ApiError.notFound('Swap request not found');
    }

    if (request.requesterId !== userId) {
      throw ApiError.forbidden('Only the requester can cancel this swap request.');
    }

    if (request.status !== 'PENDING') {
      throw ApiError.badRequest(`Cannot cancel a swap request that is already ${request.status}`);
    }

    return prisma.swapRequest.update({
      where: { id: requestId },
      data: { status: 'CANCELLED' }
    });
  }
}

export const swapRequestsService = new SwapRequestsService();
