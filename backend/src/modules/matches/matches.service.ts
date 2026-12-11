import { prisma } from '../../config/prisma.js';
import { ApiError } from '../../utils/apiError.js';
import { calculateReciprocalMatches, StudentWithSkills, ReciprocalMatchResult } from './matches.matcher.js';

export class MatchesService {
  async getReciprocalMatches(
    currentUserId: string,
    filters?: { mode?: 'ONLINE' | 'OFFLINE' | 'BOTH'; city?: string; minScore?: number }
  ): Promise<ReciprocalMatchResult[]> {
    // 1. Fetch current student with their skills
    const currentStudentRaw = await prisma.user.findUnique({
      where: { id: currentUserId },
      include: {
        skillsTeach: { include: { skill: true } },
        skillsLearn: { include: { skill: true } }
      }
    });

    if (!currentStudentRaw) {
      throw ApiError.notFound('Current student profile not found');
    }

    const currentStudent: StudentWithSkills = {
      id: currentStudentRaw.id,
      name: currentStudentRaw.name,
      email: currentStudentRaw.email,
      avatar: currentStudentRaw.avatar,
      college: currentStudentRaw.college,
      department: currentStudentRaw.department,
      year: currentStudentRaw.year,
      city: currentStudentRaw.city,
      bio: currentStudentRaw.bio,
      preferredMode: currentStudentRaw.preferredMode,
      availability: currentStudentRaw.availability,
      preferredLocation: currentStudentRaw.preferredLocation,
      rating: currentStudentRaw.rating,
      reviewsCount: currentStudentRaw.reviewsCount,
      completedSessions: currentStudentRaw.completedSessions,
      verified: currentStudentRaw.verified,
      skillsTeach: currentStudentRaw.skillsTeach.map(st => ({
        name: st.skill.name,
        category: st.skill.category,
        level: st.level
      })),
      skillsLearn: currentStudentRaw.skillsLearn.map(sl => ({
        name: sl.skill.name,
        category: sl.skill.category,
        level: sl.level
      }))
    };

    // 2. Fetch all other candidate students
    const candidatesRaw = await prisma.user.findMany({
      where: {
        id: { not: currentUserId },
        role: 'STUDENT'
      },
      include: {
        skillsTeach: { include: { skill: true } },
        skillsLearn: { include: { skill: true } }
      }
    });

    const candidates: StudentWithSkills[] = candidatesRaw.map(c => ({
      id: c.id,
      name: c.name,
      email: c.email,
      avatar: c.avatar,
      college: c.college,
      department: c.department,
      year: c.year,
      city: c.city,
      bio: c.bio,
      preferredMode: c.preferredMode,
      availability: c.availability,
      preferredLocation: c.preferredLocation,
      rating: c.rating,
      reviewsCount: c.reviewsCount,
      completedSessions: c.completedSessions,
      verified: c.verified,
      skillsTeach: c.skillsTeach.map(st => ({
        name: st.skill.name,
        category: st.skill.category,
        level: st.level
      })),
      skillsLearn: c.skillsLearn.map(sl => ({
        name: sl.skill.name,
        category: sl.skill.category,
        level: sl.level
      }))
    }));

    // 3. Compute deterministic reciprocal matches
    let matches = calculateReciprocalMatches(currentStudent, candidates);

    // 4. Apply optional filters
    if (filters?.mode && filters.mode !== 'BOTH') {
      matches = matches.filter(
        m => m.matchedStudent.preferredMode === 'BOTH' || m.matchedStudent.preferredMode === filters.mode
      );
    }

    if (filters?.city && filters.city !== 'All Cities') {
      matches = matches.filter(
        m => m.matchedStudent.city.toLowerCase() === filters.city!.toLowerCase()
      );
    }

    if (filters?.minScore && filters.minScore > 0) {
      matches = matches.filter(m => m.compatibilityScore >= filters.minScore!);
    }

    return matches;
  }
}

export const matchesService = new MatchesService();
