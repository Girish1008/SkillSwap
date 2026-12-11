import { z } from 'zod';

export const createSwapRequestSchema = z.object({
  recipientId: z.string().uuid('Invalid recipient ID format'),
  offeredSkill: z.string().min(1, 'Offered skill is required'),
  requestedSkill: z.string().min(1, 'Requested skill is required'),
  message: z.string().max(500).optional(),
  preferredTime: z.string().min(1, 'Preferred time is required'),
  preferredMode: z.enum(['ONLINE', 'OFFLINE', 'BOTH']).default('BOTH')
});

export const proposeSwapTimeSchema = z.object({
  proposedNewTime: z.string().min(1, 'Proposed new time is required')
});
