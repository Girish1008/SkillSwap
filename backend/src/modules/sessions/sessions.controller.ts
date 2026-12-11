import { Request, Response, NextFunction } from 'express';
import { sessionsService } from './sessions.service.js';
import { ApiResponse } from '../../utils/apiResponse.js';

export class SessionsController {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const status = req.query.status as 'CONFIRMED' | 'COMPLETED' | 'CANCELLED' | undefined;
      const sessions = await sessionsService.listSessions(req.user!.id, status);
      res.status(200).json(ApiResponse.success(sessions, 'Sessions retrieved successfully'));
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const session = await sessionsService.getSessionById(req.user!.id, req.params.id as string);
      res.status(200).json(ApiResponse.success(session, 'Session details retrieved'));
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const session = await sessionsService.createSession(req.user!.id, req.body);
      res.status(201).json(ApiResponse.created(session, 'Session scheduled successfully'));
    } catch (error) {
      next(error);
    }
  }

  async reschedule(req: Request, res: Response, next: NextFunction) {
    try {
      const updated = await sessionsService.rescheduleSession(
        req.user!.id,
        req.params.id as string,
        req.body
      );
      res.status(200).json(ApiResponse.success(updated, 'Session rescheduled successfully'));
    } catch (error) {
      next(error);
    }
  }

  async cancel(req: Request, res: Response, next: NextFunction) {
    try {
      const updated = await sessionsService.cancelSession(req.user!.id, req.params.id as string);
      res.status(200).json(ApiResponse.success(updated, 'Session cancelled successfully'));
    } catch (error) {
      next(error);
    }
  }

  async complete(req: Request, res: Response, next: NextFunction) {
    try {
      const updated = await sessionsService.completeSession(
        req.user!.id,
        req.params.id as string,
        req.body
      );
      res.status(200).json(ApiResponse.success(updated, 'Session marked as completed'));
    } catch (error) {
      next(error);
    }
  }
}

export const sessionsController = new SessionsController();
