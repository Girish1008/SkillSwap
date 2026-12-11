import { z } from 'zod';

export const createReviewSchema = z.object({
  sessionId: z.string().uuid('Invalid session ID format'),
  rating: z.number().int().min(1, 'Rating must be between 1 and 5').max(5, 'Rating must be between 1 and 5'),
  review: z.string().max(500, 'Review cannot exceed 500 characters').optional()
});
