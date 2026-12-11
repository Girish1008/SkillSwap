import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Valid college or personal email address required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  college: z.string().min(2, 'College name is required'),
  department: z.string().min(2, 'Department is required'),
  year: z.string().min(1, 'Year of study is required'),
  city: z.string().min(2, 'City is required'),
  avatar: z.string().url().optional(),
  bio: z.string().max(500).optional(),
  preferredMode: z.enum(['ONLINE', 'OFFLINE', 'BOTH']).default('BOTH'),
  availability: z.string().default('Weekends & Evenings'),
  skillsTeach: z
    .array(
      z.object({
        name: z.string().min(1, 'Skill name is required'),
        level: z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED']).default('INTERMEDIATE'),
        category: z.string().default('Programming & Tech')
      })
    )
    .min(1, 'Please specify at least 1 skill you can teach'),
  skillsLearn: z
    .array(
      z.object({
        name: z.string().min(1, 'Skill name is required'),
        level: z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED']).default('BEGINNER'),
        category: z.string().default('Design & Creative')
      })
    )
    .min(1, 'Please specify at least 1 skill you want to learn')
});

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required')
});

export const updateMeSchema = z.object({
  name: z.string().min(2).optional(),
  college: z.string().min(2).optional(),
  department: z.string().min(2).optional(),
  year: z.string().optional(),
  city: z.string().min(2).optional(),
  avatar: z.string().url().optional(),
  bio: z.string().max(500).optional(),
  preferredMode: z.enum(['ONLINE', 'OFFLINE', 'BOTH']).optional(),
  availability: z.string().optional(),
  preferredLocation: z.string().optional()
});
