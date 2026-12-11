import { prisma } from '../../config/prisma.js';
import { ApiError } from '../../utils/apiError.js';
import { z } from 'zod';
import { createSessionSchema, rescheduleSessionSchema, completeSessionSchema } from './sessions.validation.js';

type CreateSessionInput = z.infer<typeof createSessionSchema>;
type RescheduleSessionInput = z.infer<typeof rescheduleSessionSchema>;
type CompleteSessionInput = z.infer<typeof completeSessionSchema>;

export class SessionsService {
  async listSessions(userId: string, statusFilter?: 'CONFIRMED' | 'COMPLETED' | 'CANCELLED') {
    const where = {
      OR: [{ studentAId: userId }, { studentBId: userId }],
      ...(statusFilter && { status: statusFilter })
    };

    const sessions = await prisma.session.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        studentA: {
          select: { id: true, name: true, avatar: true, college: true, email: true, rating: true }
        },
        studentB: {
          select: { id: true, name: true, avatar: true, college: true, email: true, rating: true }
        },
        reviews: true
      }
    });

    return sessions.map(s => {
      const isStudentA = s.studentAId === userId;
      const partner = isStudentA ? s.studentB : s.studentA;
      return {
        id: s.id,
        skill: s.skill,
        date: s.date,
        time: s.time,
        durationMinutes: s.durationMinutes,
        mode: s.mode,
        locationOrLink: s.locationOrLink,
        status: s.status,
        partner,
        isHost: isStudentA,
        createdAt: s.createdAt,
        reviews: s.reviews
      };
    });
  }

  async getSessionById(userId: string, sessionId: string) {
    const session = await prisma.session.findUnique({
      where: { id: sessionId },
      include: {
        studentA: {
          select: { id: true, name: true, avatar: true, college: true, email: true, rating: true }
        },
        studentB: {
          select: { id: true, name: true, avatar: true, college: true, email: true, rating: true }
        },
        reviews: true
      }
    });

    if (!session) {
      throw ApiError.notFound('Session not found');
    }

    if (session.studentAId !== userId && session.studentBId !== userId) {
      throw ApiError.forbidden('You are not a participant in this session.');
    }

    const partner = session.studentAId === userId ? session.studentB : session.studentA;
    return { ...session, partner };
  }

  async createSession(userId: string, input: CreateSessionInput) {
    if (userId === input.partnerId) {
      throw ApiError.badRequest('You cannot schedule a session with yourself.');
    }

    const partner = await prisma.user.findUnique({ where: { id: input.partnerId } });
    if (!partner) {
      throw ApiError.notFound('Partner student not found.');
    }

    // Check for overlapping confirmed sessions for the user at the exact same date and time
    const overlapping = await prisma.session.findFirst({
      where: {
        OR: [{ studentAId: userId }, { studentBId: userId }],
        date: input.date,
        time: input.time,
        status: 'CONFIRMED'
      }
    });

    if (overlapping) {
      throw ApiError.conflict('You already have another confirmed session scheduled at this date and time.');
    }

    const user = await prisma.user.findUnique({ where: { id: userId } });

    const session = await prisma.$transaction(async tx => {
      const newSession = await tx.session.create({
        data: {
          studentAId: userId,
          studentBId: input.partnerId,
          skill: input.skill.trim(),
          date: input.date.trim(),
          time: input.time.trim(),
          durationMinutes: input.durationMinutes,
          mode: input.mode,
          locationOrLink: input.locationOrLink.trim(),
          status: 'CONFIRMED'
        },
        include: {
          studentA: { select: { id: true, name: true, avatar: true, college: true } },
          studentB: { select: { id: true, name: true, avatar: true, college: true } }
        }
      });

      await tx.notification.create({
        data: {
          studentId: input.partnerId,
          title: `📅 New Session Scheduled: ${input.skill}`,
          description: `${user?.name} has scheduled a ${input.durationMinutes}-minute session on ${input.date} at ${input.time}.`,
          type: 'SESSION_SCHEDULED',
          link: '/sessions'
        }
      });

      return newSession;
    });

    return session;
  }

  async rescheduleSession(userId: string, sessionId: string, input: RescheduleSessionInput) {
    const session = await prisma.session.findUnique({
      where: { id: sessionId },
      include: { studentA: true, studentB: true }
    });

    if (!session) {
      throw ApiError.notFound('Session not found');
    }

    if (session.studentAId !== userId && session.studentBId !== userId) {
      throw ApiError.forbidden('You are not a participant in this session.');
    }

    if (session.status !== 'CONFIRMED') {
      throw ApiError.badRequest(`Cannot reschedule a session with status ${session.status}`);
    }

    const partnerId = session.studentAId === userId ? session.studentBId : session.studentAId;
    const actorName = session.studentAId === userId ? session.studentA.name : session.studentB.name;

    const updated = await prisma.$transaction(async tx => {
      const s = await tx.session.update({
        where: { id: sessionId },
        data: {
          date: input.date.trim(),
          time: input.time.trim(),
          ...(input.locationOrLink && { locationOrLink: input.locationOrLink.trim() })
        }
      });

      await tx.notification.create({
        data: {
          studentId: partnerId,
          title: `🔄 Session Rescheduled: ${session.skill}`,
          description: `${actorName} rescheduled the session to ${input.date} at ${input.time}.`,
          type: 'SESSION_RESCHEDULED',
          link: '/sessions'
        }
      });

      return s;
    });

    return updated;
  }

  async cancelSession(userId: string, sessionId: string) {
    const session = await prisma.session.findUnique({
      where: { id: sessionId },
      include: { studentA: true, studentB: true }
    });

    if (!session) {
      throw ApiError.notFound('Session not found');
    }

    if (session.studentAId !== userId && session.studentBId !== userId) {
      throw ApiError.forbidden('You are not a participant in this session.');
    }

    if (session.status !== 'CONFIRMED') {
      throw ApiError.badRequest(`Cannot cancel a session that is already ${session.status}`);
    }

    const partnerId = session.studentAId === userId ? session.studentBId : session.studentAId;
    const actorName = session.studentAId === userId ? session.studentA.name : session.studentB.name;

    const updated = await prisma.$transaction(async tx => {
      const s = await tx.session.update({
        where: { id: sessionId },
        data: { status: 'CANCELLED' }
      });

      await tx.notification.create({
        data: {
          studentId: partnerId,
          title: `❌ Session Cancelled: ${session.skill}`,
          description: `${actorName} cancelled the scheduled session on ${session.date}.`,
          type: 'SESSION_CANCELLED',
          link: '/sessions'
        }
      });

      return s;
    });

    return updated;
  }

  async completeSession(userId: string, sessionId: string, feedback?: CompleteSessionInput) {
    const session = await prisma.session.findUnique({
      where: { id: sessionId }
    });

    if (!session) {
      throw ApiError.notFound('Session not found');
    }

    if (session.studentAId !== userId && session.studentBId !== userId) {
      throw ApiError.forbidden('You are not a participant in this session.');
    }

    if (session.status !== 'CONFIRMED') {
      throw ApiError.badRequest(`Cannot complete a session with status ${session.status}`);
    }

    const partnerId = session.studentAId === userId ? session.studentBId : session.studentAId;

    return prisma.$transaction(async tx => {
      const updated = await tx.session.update({
        where: { id: sessionId },
        data: { status: 'COMPLETED' }
      });

      // Increment completedSessions count for both students
      await Promise.all([
        tx.user.update({
          where: { id: session.studentAId },
          data: { completedSessions: { increment: 1 } }
        }),
        tx.user.update({
          where: { id: session.studentBId },
          data: { completedSessions: { increment: 1 } }
        })
      ]);

      // If rating feedback provided, create review
      if (feedback?.rating) {
        await tx.review.create({
          data: {
            sessionId,
            reviewerId: userId,
            studentId: partnerId,
            rating: feedback.rating,
            review: feedback.review?.trim()
          }
        });

        // Recalculate partner's average rating
        const allReviews = await tx.review.findMany({
          where: { studentId: partnerId }
        });

        const avg = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
        await tx.user.update({
          where: { id: partnerId },
          data: {
            rating: parseFloat(avg.toFixed(1)),
            reviewsCount: allReviews.length
          }
        });
      }

      await tx.notification.create({
        data: {
          studentId: partnerId,
          title: `🎉 Session Marked Complete: ${session.skill}`,
          description: `Great job on completing your session! Please leave a review for your partner.`,
          type: 'SESSION_COMPLETED',
          link: '/sessions'
        }
      });

      return updated;
    });
  }
}

export const sessionsService = new SessionsService();
