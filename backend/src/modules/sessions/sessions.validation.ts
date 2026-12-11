import { z } from 'zod';

export const createSessionSchema = z.object({
  partnerId: z.string().uuid('Invalid partner ID format'),
  skill: z.string().min(1, 'Skill is required'),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  durationMinutes: z.union([z.literal(30), z.literal(60), z.literal(90)]).default(60),
  mode: z.enum(['ONLINE', 'OFFLINE']).default('ONLINE'),
  locationOrLink: z.string().min(1, 'Location or meeting link is required')
});

export const rescheduleSessionSchema = z.object({
  date: z.string().min(1, 'New date is required'),
  time: z.string().min(1, 'New time is required'),
  locationOrLink: z.string().optional()
});

export const completeSessionSchema = z.object({
  rating: z.number().int().min(1).max(5).optional(),
  review: z.string().max(500).optional()
});
