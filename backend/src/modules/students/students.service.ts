import { prisma } from '../../config/prisma.js';
import { ApiError } from '../../utils/apiError.js';
import { PaginationMeta } from '../../utils/apiResponse.js';
import { z } from 'zod';
import { queryStudentsSchema, addSkillSchema } from './students.validation.js';
import { Prisma } from '@prisma/client';

type QueryStudentsInput = z.infer<typeof queryStudentsSchema>;
type AddSkillInput = z.infer<typeof addSkillSchema>;

export class StudentsService {
  async listStudents(query: QueryStudentsInput, currentUserId?: string) {
    const page = query.page || 1;
    const limit = query.limit || 12;
    const skip = (page - 1) * limit;

    const where: Prisma.UserWhereInput = {
      role: 'STUDENT',
      ...(currentUserId && { id: { not: currentUserId } })
    };

    // Text Search
    if (query.search && query.search.trim()) {
      const q = query.search.trim();
      where.OR = [
        { name: { contains: q, mode: 'insensitive' } },
        { college: { contains: q, mode: 'insensitive' } },
        { city: { contains: q, mode: 'insensitive' } },
        { department: { contains: q, mode: 'insensitive' } },
        {
          skillsTeach: {
            some: { skill: { name: { contains: q, mode: 'insensitive' } } }
          }
        },
        {
          skillsLearn: {
            some: { skill: { name: { contains: q, mode: 'insensitive' } } }
          }
        }
      ];
    }

    // Skill Filter
    if (query.skill && query.skill.trim()) {
      where.skillsTeach = {
        some: {
          skill: { name: { contains: query.skill.trim(), mode: 'insensitive' } },
          ...(query.level && { level: query.level })
        }
      };
    } else if (query.level) {
      where.skillsTeach = {
        some: { level: query.level }
      };
    }

    // Category Filter
    if (query.category && query.category !== 'All Skills') {
      where.skillsTeach = {
        some: {
          skill: { category: { equals: query.category, mode: 'insensitive' } }
        }
      };
    }

    // College Filter
    if (query.college && query.college !== 'All Colleges') {
      where.college = { contains: query.college.split(' ')[0], mode: 'insensitive' };
    }

    // City Filter
    if (query.city && query.city !== 'All Cities') {
      where.city = { equals: query.city, mode: 'insensitive' };
    }

    // Mode Filter
    if (query.mode && query.mode !== 'BOTH') {
      where.OR = [
        { preferredMode: query.mode },
        { preferredMode: 'BOTH' }
      ];
    }

    // Availability Filter
    if (query.availability && query.availability !== 'All Availability') {
      where.availability = { contains: query.availability, mode: 'insensitive' };
    }

    const [total, students] = await Promise.all([
      prisma.user.count({ where }),
      prisma.user.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          [query.sortBy]: query.sortOrder
        },
        select: {
          id: true,
          name: true,
          email: true,
          avatar: true,
          college: true,
          department: true,
          year: true,
          city: true,
          bio: true,
          verified: true,
          preferredMode: true,
          availability: true,
          preferredLocation: true,
          rating: true,
          reviewsCount: true,
          completedSessions: true,
          isComplete: true,
          createdAt: true,
          skillsTeach: {
            include: { skill: true }
          },
          skillsLearn: {
            include: { skill: true }
          }
        }
      })
    ]);

    const formattedStudents = students.map(s => ({
      ...s,
      skillsTeach: s.skillsTeach.map(st => ({
        id: st.id,
        skillId: st.skill.id,
        name: st.skill.name,
        category: st.skill.category,
        level: st.level
      })),
      skillsLearn: s.skillsLearn.map(sl => ({
        id: sl.id,
        skillId: sl.skill.id,
        name: sl.skill.name,
        category: sl.skill.category,
        level: sl.level
      }))
    }));

    const totalPages = Math.ceil(total / limit);
    const meta: PaginationMeta = {
      page,
      limit,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1
    };

    return { students: formattedStudents, meta };
  }

  async getStudentById(id: string) {
    const student = await prisma.user.findUnique({
      where: { id },
      include: {
        skillsTeach: { include: { skill: true } },
        skillsLearn: { include: { skill: true } },
        reviewsReceived: {
          take: 5,
          orderBy: { createdAt: 'desc' },
          include: {
            reviewer: {
              select: { id: true, name: true, avatar: true, college: true }
            }
          }
        }
      }
    });

    if (!student) {
      throw ApiError.notFound('Student not found');
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, verificationToken, ...safeStudent } = student;

    return {
      ...safeStudent,
      skillsTeach: safeStudent.skillsTeach.map(st => ({
        id: st.id,
        skillId: st.skill.id,
        name: st.skill.name,
        category: st.skill.category,
        level: st.level
      })),
      skillsLearn: safeStudent.skillsLearn.map(sl => ({
        id: sl.id,
        skillId: sl.skill.id,
        name: sl.skill.name,
        category: sl.skill.category,
        level: sl.level
      }))
    };
  }

  async addSkillToStudent(studentId: string, input: AddSkillInput) {
    const skill = await prisma.skill.upsert({
      where: { name: input.name.trim() },
      update: {},
      create: {
        name: input.name.trim(),
        category: input.category || 'Programming & Tech'
      }
    });

    if (input.type === 'teach') {
      const existing = await prisma.studentSkillTeach.findUnique({
        where: {
          studentId_skillId: {
            studentId,
            skillId: skill.id
          }
        }
      });

      if (existing) {
        throw ApiError.conflict('This skill is already on your teaching list.');
      }

      return prisma.studentSkillTeach.create({
        data: {
          studentId,
          skillId: skill.id,
          level: input.level
        },
        include: { skill: true }
      });
    } else {
      const existing = await prisma.studentSkillLearn.findUnique({
        where: {
          studentId_skillId: {
            studentId,
            skillId: skill.id
          }
        }
      });

      if (existing) {
        throw ApiError.conflict('This skill is already on your learning wishlist.');
      }

      return prisma.studentSkillLearn.create({
        data: {
          studentId,
          skillId: skill.id,
          level: input.level
        },
        include: { skill: true }
      });
    }
  }

  async removeSkillFromStudent(studentId: string, type: 'teach' | 'learn', entryId: string) {
    if (type === 'teach') {
      const item = await prisma.studentSkillTeach.findUnique({
        where: { id: entryId }
      });

      if (!item || item.studentId !== studentId) {
        throw ApiError.notFound('Skill not found in your teaching list.');
      }

      await prisma.studentSkillTeach.delete({ where: { id: entryId } });
    } else {
      const item = await prisma.studentSkillLearn.findUnique({
        where: { id: entryId }
      });

      if (!item || item.studentId !== studentId) {
        throw ApiError.notFound('Skill not found in your learning wishlist.');
      }

      await prisma.studentSkillLearn.delete({ where: { id: entryId } });
    }

    return { message: 'Skill removed successfully' };
  }
}

export const studentsService = new StudentsService();
