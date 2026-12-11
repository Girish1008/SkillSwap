import { Request, Response, NextFunction } from 'express';
import { learningRequestsService } from './learningRequests.service.js';
import { ApiResponse } from '../../utils/apiResponse.js';

export class LearningRequestsController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const request = await learningRequestsService.createRequest(req.user!.id, req.body);
      res.status(201).json(ApiResponse.created(request, 'Learning request sent successfully'));
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const type = (req.query.type as 'all' | 'sent' | 'received') || 'all';
      const requests = await learningRequestsService.getRequests(req.user!.id, type);
      res.status(200).json(ApiResponse.success(requests, 'Requests retrieved successfully'));
    } catch (error) {
      next(error);
    }
  }

  async accept(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await learningRequestsService.acceptRequest(req.user!.id, req.params.id as string);
      res.status(200).json(ApiResponse.success(result, 'Learning request accepted and session scheduled'));
    } catch (error) {
      next(error);
    }
  }

  async decline(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await learningRequestsService.declineRequest(req.user!.id, req.params.id as string);
      res.status(200).json(ApiResponse.success(result, 'Learning request declined'));
    } catch (error) {
      next(error);
    }
  }

  async proposeTime(req: Request, res: Response, next: NextFunction) {
    try {
      const { proposedNewTime } = req.body;
      const result = await learningRequestsService.proposeTime(
        req.user!.id,
        req.params.id as string,
        proposedNewTime
      );
      res.status(200).json(ApiResponse.success(result, 'Alternate time proposed successfully'));
    } catch (error) {
      next(error);
    }
  }

  async cancel(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await learningRequestsService.cancelRequest(req.user!.id, req.params.id as string);
      res.status(200).json(ApiResponse.success(result, 'Learning request cancelled'));
    } catch (error) {
      next(error);
    }
  }
}

export const learningRequestsController = new LearningRequestsController();
