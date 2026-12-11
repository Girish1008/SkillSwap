import { prisma } from '../../config/prisma.js';
import { ApiError } from '../../utils/apiError.js';
import { z } from 'zod';
import { createLearningRequestSchema } from './learningRequests.validation.js';

type CreateLearningRequestInput = z.infer<typeof createLearningRequestSchema>;

export class LearningRequestsService {
  async createRequest(requesterId: string, input: CreateLearningRequestInput) {
    if (requesterId === input.recipientId) {
      throw ApiError.badRequest('You cannot send a learning request to yourself.');
    }

    const recipient = await prisma.user.findUnique({
      where: { id: input.recipientId }
    });

    if (!recipient) {
      throw ApiError.notFound('Recipient student was not found.');
    }

    // Check for duplicate pending requests
    const duplicate = await prisma.learningRequest.findFirst({
      where: {
        requesterId,
        recipientId: input.recipientId,
        requestedSkill: { equals: input.requestedSkill.trim(), mode: 'insensitive' },
        status: 'PENDING'
      }
    });

    if (duplicate) {
      throw ApiError.conflict('An active pending request for this skill already exists with this student.');
    }

    const requester = await prisma.user.findUnique({ where: { id: requesterId } });

    const request = await prisma.$transaction(async tx => {
      const newReq = await tx.learningRequest.create({
        data: {
          requesterId,
          recipientId: input.recipientId,
          requestedSkill: input.requestedSkill.trim(),
          offeredSkill: input.offeredSkill?.trim(),
          message: input.message?.trim(),
          preferredTime: input.preferredTime.trim(),
          preferredMode: input.preferredMode,
          status: 'PENDING'
        },
        include: {
          requester: {
            select: { id: true, name: true, avatar: true, college: true }
          },
          recipient: {
            select: { id: true, name: true, avatar: true, college: true }
          }
        }
      });

      // Send notification to recipient
      await tx.notification.create({
        data: {
          studentId: input.recipientId,
          title: `📩 New Learning Request from ${requester?.name || 'a student'}`,
          description: `Wants to learn ${input.requestedSkill.trim()} from you: "${input.message || 'Looking forward to learning from you!'}"`,
          type: 'REQUEST_RECEIVED',
          link: '/requests'
        }
      });

      return newReq;
    });

    return request;
  }

  async getRequests(userId: string, type: 'all' | 'sent' | 'received' = 'all') {
    const where =
      type === 'sent'
        ? { requesterId: userId }
        : type === 'received'
        ? { recipientId: userId }
        : { OR: [{ requesterId: userId }, { recipientId: userId }] };

    return prisma.learningRequest.findMany({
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

  async acceptRequest(userId: string, requestId: string) {
    const request = await prisma.learningRequest.findUnique({
      where: { id: requestId },
      include: { requester: true, recipient: true }
    });

    if (!request) {
      throw ApiError.notFound('Request not found');
    }

    if (request.recipientId !== userId) {
      throw ApiError.forbidden('Only the recipient can accept this learning request.');
    }

    if (request.status !== 'PENDING') {
      throw ApiError.badRequest(`Cannot accept a request with status ${request.status}`);
    }

    return prisma.$transaction(async tx => {
      const updatedRequest = await tx.learningRequest.update({
        where: { id: requestId },
        data: { status: 'ACCEPTED' }
      });

      // Automatically create a scheduled session
      const newSession = await tx.session.create({
        data: {
          learningRequestId: request.id,
          studentAId: request.recipientId, // Teacher
          studentBId: request.requesterId, // Learner
          skill: request.requestedSkill,
          date: 'Next Saturday',
          time: request.proposedNewTime || request.preferredTime,
          durationMinutes: 60,
          mode: request.preferredMode,
          locationOrLink:
            request.preferredMode === 'ONLINE'
              ? 'https://meet.google.com/skp-swap-live'
              : `${request.recipient.college} Library / Campus Center`,
          status: 'CONFIRMED'
        }
      });

      // Notify the requester
      await tx.notification.create({
        data: {
          studentId: request.requesterId,
          title: `🎉 ${request.recipient.name} accepted your learning request!`,
          description: `Your session for ${request.requestedSkill} has been confirmed.`,
          type: 'REQUEST_ACCEPTED',
          link: '/sessions'
        }
      });

      return { request: updatedRequest, session: newSession };
    });
  }

  async declineRequest(userId: string, requestId: string) {
    const request = await prisma.learningRequest.findUnique({
      where: { id: requestId },
      include: { recipient: true }
    });

    if (!request) {
      throw ApiError.notFound('Request not found');
    }

    if (request.recipientId !== userId) {
      throw ApiError.forbidden('Only the recipient can decline this learning request.');
    }

    if (request.status !== 'PENDING') {
      throw ApiError.badRequest(`Cannot decline a request that is ${request.status}`);
    }

    const updated = await prisma.learningRequest.update({
      where: { id: requestId },
      data: { status: 'DECLINED' }
    });

    await prisma.notification.create({
      data: {
        studentId: request.requesterId,
        title: `Request Update: ${request.requestedSkill}`,
        description: `${request.recipient.name} was unable to accept your request at this time.`,
        type: 'REQUEST_DECLINED',
        link: '/requests'
      }
    });

    return updated;
  }

  async proposeTime(userId: string, requestId: string, proposedNewTime: string) {
    const request = await prisma.learningRequest.findUnique({
      where: { id: requestId },
      include: { requester: true, recipient: true }
    });

    if (!request) {
      throw ApiError.notFound('Request not found');
    }

    if (request.recipientId !== userId && request.requesterId !== userId) {
      throw ApiError.forbidden('You are not a participant in this request.');
    }

    const targetUserId = request.recipientId === userId ? request.requesterId : request.recipientId;

    const updated = await prisma.learningRequest.update({
      where: { id: requestId },
      data: { proposedNewTime: proposedNewTime.trim() }
    });

    await prisma.notification.create({
      data: {
        studentId: targetUserId,
        title: `⏰ Alternate Time Proposed for ${request.requestedSkill}`,
        description: `Proposed time: ${proposedNewTime.trim()}`,
        type: 'TIME_PROPOSED',
        link: '/requests'
      }
    });

    return updated;
  }

  async cancelRequest(userId: string, requestId: string) {
    const request = await prisma.learningRequest.findUnique({
      where: { id: requestId }
    });

    if (!request) {
      throw ApiError.notFound('Request not found');
    }

    if (request.requesterId !== userId) {
      throw ApiError.forbidden('Only the requester can cancel this learning request.');
    }

    if (request.status !== 'PENDING') {
      throw ApiError.badRequest(`Cannot cancel a request that is already ${request.status}`);
    }

    return prisma.learningRequest.update({
      where: { id: requestId },
      data: { status: 'CANCELLED' }
    });
  }
}

export const learningRequestsService = new LearningRequestsService();
