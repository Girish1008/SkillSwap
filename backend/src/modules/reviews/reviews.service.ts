import { prisma } from '../../config/prisma.js';
import { ApiError } from '../../utils/apiError.js';
import { z } from 'zod';
import { createReviewSchema } from './reviews.validation.js';

type CreateReviewInput = z.infer<typeof createReviewSchema>;

export class ReviewsService {
  async createReview(reviewerId: string, input: CreateReviewInput) {
    const session = await prisma.session.findUnique({
      where: { id: input.sessionId }
    });

    if (!session) {
      throw ApiError.notFound('Session not found.');
    }

    if (session.status !== 'COMPLETED') {
      throw ApiError.badRequest('You can only review completed sessions.');
    }

    if (session.studentAId !== reviewerId && session.studentBId !== reviewerId) {
      throw ApiError.forbidden('You were not a participant in this session.');
    }

    const targetStudentId = session.studentAId === reviewerId ? session.studentBId : session.studentAId;

    // Check for duplicate review for this session by reviewer
    const existing = await prisma.review.findUnique({
      where: {
        sessionId_reviewerId: {
          sessionId: input.sessionId,
          reviewerId
        }
      }
    });

    if (existing) {
      throw ApiError.conflict('You have already submitted a review for this session.');
    }

    const reviewer = await prisma.user.findUnique({ where: { id: reviewerId } });

    return prisma.$transaction(async tx => {
      const review = await tx.review.create({
        data: {
          sessionId: input.sessionId,
          reviewerId,
          studentId: targetStudentId,
          rating: input.rating,
          review: input.review?.trim()
        },
        include: {
          reviewer: {
            select: { id: true, name: true, avatar: true, college: true }
          }
        }
      });

      // Recalculate target student's average rating
      const allReviews = await tx.review.findMany({
        where: { studentId: targetStudentId }
      });

      const avg = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
      await tx.user.update({
        where: { id: targetStudentId },
        data: {
          rating: parseFloat(avg.toFixed(1)),
          reviewsCount: allReviews.length
        }
      });

      // Send in-app notification to reviewed student
      await tx.notification.create({
        data: {
          studentId: targetStudentId,
          title: `⭐ New ${input.rating}-Star Review Received!`,
          description: `${reviewer?.name} left feedback for your ${session.skill} session: "${input.review || 'Awesome session!'}"`,
          type: 'NEW_REVIEW',
          link: '/profile'
        }
      });

      return review;
    });
  }

  async getReviewsForStudent(studentId: string, page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [total, reviews] = await Promise.all([
      prisma.review.count({ where: { studentId } }),
      prisma.review.findMany({
        where: { studentId },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          reviewer: {
            select: { id: true, name: true, avatar: true, college: true, city: true }
          },
          session: {
            select: { id: true, skill: true, date: true }
          }
        }
      })
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      reviews,
      meta: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    };
  }
}

export const reviewsService = new ReviewsService();
