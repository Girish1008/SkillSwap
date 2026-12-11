import { prisma } from '../../config/prisma.js';
import { ApiError } from '../../utils/apiError.js';
import { hashPassword, comparePassword } from '../../utils/password.js';
import { signToken } from '../../utils/jwt.js';
import { z } from 'zod';
import { registerSchema, updateMeSchema } from './auth.validation.js';

type RegisterInput = z.infer<typeof registerSchema>;
type UpdateMeInput = z.infer<typeof updateMeSchema>;

export class AuthService {
  async register(input: RegisterInput) {
    const existing = await prisma.user.findUnique({
      where: { email: input.email.toLowerCase().trim() }
    });

    if (existing) {
      throw ApiError.conflict('An account with this email address already exists.');
    }

    const hashedPassword = await hashPassword(input.password);

    // Atomic transaction creating user, skills, and welcome notification
    const student = await prisma.$transaction(async tx => {
      const newUser = await tx.user.create({
        data: {
          name: input.name.trim(),
          email: input.email.toLowerCase().trim(),
          password: hashedPassword,
          role: 'STUDENT',
          avatar:
            input.avatar ||
            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
          college: input.college.trim(),
          department: input.department.trim(),
          year: input.year.trim(),
          city: input.city.trim(),
          bio: input.bio?.trim() || `Student at ${input.college.trim()}. Passionate about peer skill exchange.`,
          preferredMode: input.preferredMode,
          availability: input.availability.trim(),
          verified: true,
          isComplete: true
        }
      });

      // Upsert skills and associate with student
      for (const teach of input.skillsTeach) {
        const skill = await tx.skill.upsert({
          where: { name: teach.name.trim() },
          update: {},
          create: {
            name: teach.name.trim(),
            category: teach.category || 'Programming & Tech'
          }
        });

        await tx.studentSkillTeach.create({
          data: {
            studentId: newUser.id,
            skillId: skill.id,
            level: teach.level
          }
        });
      }

      for (const learn of input.skillsLearn) {
        const skill = await tx.skill.upsert({
          where: { name: learn.name.trim() },
          update: {},
          create: {
            name: learn.name.trim(),
            category: learn.category || 'Design & Creative'
          }
        });

        await tx.studentSkillLearn.create({
          data: {
            studentId: newUser.id,
            skillId: skill.id,
            level: learn.level
          }
        });
      }

      // Create welcome notification
      await tx.notification.create({
        data: {
          studentId: newUser.id,
          title: `🎉 Welcome to SkillSwap, ${newUser.name.split(' ')[0]}!`,
          description: `Your student profile has been created with ${input.skillsTeach.length} teaching skills and ${input.skillsLearn.length} learning goals.`,
          type: 'WELCOME',
          link: '/skill-swaps'
        }
      });

      return newUser;
    });

    const token = signToken({
      userId: student.id,
      email: student.email,
      role: student.role
    });

    const studentProfile = await this.getMe(student.id);

    return { student: studentProfile, token };
  }

  async login(email: string, passwordPlain: string) {
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() }
    });

    if (!user) {
      throw ApiError.unauthorized('Invalid email or password.');
    }

    const isMatch = await comparePassword(passwordPlain, user.password);
    if (!isMatch) {
      throw ApiError.unauthorized('Invalid email or password.');
    }

    const token = signToken({
      userId: user.id,
      email: user.email,
      role: user.role
    });

    const studentProfile = await this.getMe(user.id);

    return { student: studentProfile, token };
  }

  async getMe(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        skillsTeach: {
          include: { skill: true }
        },
        skillsLearn: {
          include: { skill: true }
        }
      }
    });

    if (!user) {
      throw ApiError.notFound('Student profile not found.');
    }

    // Exclude password from response
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, verificationToken, ...safeUser } = user;

    return {
      ...safeUser,
      skillsTeach: safeUser.skillsTeach.map(st => ({
        id: st.id,
        skillId: st.skill.id,
        name: st.skill.name,
        category: st.skill.category,
        level: st.level
      })),
      skillsLearn: safeUser.skillsLearn.map(sl => ({
        id: sl.id,
        skillId: sl.skill.id,
        name: sl.skill.name,
        category: sl.skill.category,
        level: sl.level
      }))
    };
  }

  async updateMe(userId: string, input: UpdateMeInput) {
    const updated = await prisma.user.update({
      where: { id: userId },
      data: {
        ...(input.name && { name: input.name.trim() }),
        ...(input.college && { college: input.college.trim() }),
        ...(input.department && { department: input.department.trim() }),
        ...(input.year && { year: input.year.trim() }),
        ...(input.city && { city: input.city.trim() }),
        ...(input.avatar && { avatar: input.avatar }),
        ...(input.bio !== undefined && { bio: input.bio }),
        ...(input.preferredMode && { preferredMode: input.preferredMode }),
        ...(input.availability && { availability: input.availability }),
        ...(input.preferredLocation !== undefined && { preferredLocation: input.preferredLocation })
      }
    });

    return this.getMe(updated.id);
  }
}

export const authService = new AuthService();
