import { z } from 'zod';

export const createLearningRequestSchema = z.object({
  recipientId: z.string().uuid('Invalid recipient ID format'),
  requestedSkill: z.string().min(1, 'Requested skill is required'),
  offeredSkill: z.string().optional(),
  message: z.string().max(500).optional(),
  preferredTime: z.string().min(1, 'Preferred time is required'),
  preferredMode: z.enum(['ONLINE', 'OFFLINE', 'BOTH']).default('ONLINE')
});

export const proposeTimeSchema = z.object({
  proposedNewTime: z.string().min(1, 'Proposed new time is required')
});
