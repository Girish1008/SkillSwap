import { z } from 'zod';

export const queryStudentsSchema = z.object({
  search: z.string().optional(),
  skill: z.string().optional(),
  category: z.string().optional(),
  college: z.string().optional(),
  city: z.string().optional(),
  mode: z.enum(['ONLINE', 'OFFLINE', 'BOTH']).optional(),
  level: z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED']).optional(),
  availability: z.string().optional(),
  page: z.string().optional().transform(val => (val ? Math.max(1, parseInt(val, 10)) : 1)),
  limit: z.string().optional().transform(val => (val ? Math.min(50, Math.max(1, parseInt(val, 10))) : 12)),
  sortBy: z.enum(['rating', 'completedSessions', 'name', 'createdAt']).default('rating'),
  sortOrder: z.enum(['asc', 'desc']).default('desc')
});

export const addSkillSchema = z.object({
  type: z.enum(['teach', 'learn']),
  name: z.string().min(1, 'Skill name is required').max(100),
  level: z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED']).default('INTERMEDIATE'),
  category: z.string().default('Programming & Tech')
});

export const updateSkillSchema = z.object({
  level: z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED']).optional(),
  category: z.string().optional()
});
