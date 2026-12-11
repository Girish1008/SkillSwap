import { prisma } from '../../config/prisma.js';
import { ApiError } from '../../utils/apiError.js';

export class NotificationsService {
  async listNotifications(studentId: string) {
    const notifications = await prisma.notification.findMany({
      where: { studentId },
      orderBy: { createdAt: 'desc' },
      take: 50
    });

    const unreadCount = await prisma.notification.count({
      where: { studentId, read: false }
    });

    return { notifications, unreadCount };
  }

  async markAsRead(studentId: string, notificationId: string) {
    const notif = await prisma.notification.findUnique({
      where: { id: notificationId }
    });

    if (!notif) {
      throw ApiError.notFound('Notification not found.');
    }

    if (notif.studentId !== studentId) {
      throw ApiError.forbidden('You cannot modify another user\'s notification.');
    }

    return prisma.notification.update({
      where: { id: notificationId },
      data: { read: true }
    });
  }

  async markAllAsRead(studentId: string) {
    await prisma.notification.updateMany({
      where: { studentId, read: false },
      data: { read: true }
    });

    return { message: 'All notifications marked as read' };
  }
}

export const notificationsService = new NotificationsService();
