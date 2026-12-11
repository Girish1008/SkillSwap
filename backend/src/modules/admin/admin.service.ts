import { prisma } from '../../config/prisma.js';
import { ApiError } from '../../utils/apiError.js';

export class AdminService {
  async getDashboardStats() {
    const [
      totalStudents,
      verifiedStudents,
      totalSkills,
      totalSessions,
      completedSessions,
      pendingLearningRequests,
      pendingSwapRequests,
      totalReviews
    ] = await Promise.all([
      prisma.user.count({ where: { role: 'STUDENT' } }),
      prisma.user.count({ where: { role: 'STUDENT', verified: true } }),
      prisma.skill.count(),
      prisma.session.count(),
      prisma.session.count({ where: { status: 'COMPLETED' } }),
      prisma.learningRequest.count({ where: { status: 'PENDING' } }),
      prisma.swapRequest.count({ where: { status: 'PENDING' } }),
      prisma.review.count()
    ]);

    const pendingRequests = pendingLearningRequests + pendingSwapRequests;

    // Group students by college
    const collegeDistribution = await prisma.user.groupBy({
      by: ['college'],
      where: { role: 'STUDENT' },
      _count: { id: true },
      orderBy: { _count: { id: 'desc' } },
      take: 10
    });

    return {
      overview: {
        totalStudents,
        verifiedStudents,
        totalSkills,
        totalSessions,
        completedSessions,
        pendingRequests,
        totalReviews
      },
      topColleges: collegeDistribution.map(c => ({
        college: c.college,
        studentCount: c._count.id
      }))
    };
  }

  async setStudentVerification(studentId: string, verified: boolean) {
    const student = await prisma.user.findUnique({
      where: { id: studentId }
    });

    if (!student) {
      throw ApiError.notFound('Student not found');
    }

    return prisma.user.update({
      where: { id: studentId },
      data: { verified },
      select: { id: true, name: true, email: true, verified: true }
    });
  }
}

export const adminService = new AdminService();
