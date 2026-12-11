import { Request, Response, NextFunction } from 'express';
import { notificationsService } from './notifications.service.js';
import { ApiResponse } from '../../utils/apiResponse.js';

export class NotificationsController {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await notificationsService.listNotifications(req.user!.id);
      res.status(200).json(ApiResponse.success(data, 'Notifications retrieved'));
    } catch (error) {
      next(error);
    }
  }

  async markAsRead(req: Request, res: Response, next: NextFunction) {
    try {
      const notif = await notificationsService.markAsRead(req.user!.id, req.params.id as string);
      res.status(200).json(ApiResponse.success(notif, 'Notification marked as read'));
    } catch (error) {
      next(error);
    }
  }

  async markAllAsRead(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await notificationsService.markAllAsRead(req.user!.id);
      res.status(200).json(ApiResponse.success(result, 'All notifications marked as read'));
    } catch (error) {
      next(error);
    }
  }
}

export const notificationsController = new NotificationsController();
