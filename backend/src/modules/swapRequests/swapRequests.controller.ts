import { Request, Response, NextFunction } from 'express';
import { swapRequestsService } from './swapRequests.service.js';
import { ApiResponse } from '../../utils/apiResponse.js';

export class SwapRequestsController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const request = await swapRequestsService.createSwapRequest(req.user!.id, req.body);
      res.status(201).json(ApiResponse.created(request, 'Skill swap request created successfully'));
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const type = (req.query.type as 'all' | 'sent' | 'received') || 'all';
      const requests = await swapRequestsService.getSwapRequests(req.user!.id, type);
      res.status(200).json(ApiResponse.success(requests, 'Swap requests retrieved successfully'));
    } catch (error) {
      next(error);
    }
  }

  async accept(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await swapRequestsService.acceptSwapRequest(req.user!.id, req.params.id as string);
      res.status(200).json(ApiResponse.success(result, 'Swap request accepted and session scheduled'));
    } catch (error) {
      next(error);
    }
  }

  async decline(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await swapRequestsService.declineSwapRequest(req.user!.id, req.params.id as string);
      res.status(200).json(ApiResponse.success(result, 'Swap request declined'));
    } catch (error) {
      next(error);
    }
  }

  async cancel(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await swapRequestsService.cancelSwapRequest(req.user!.id, req.params.id as string);
      res.status(200).json(ApiResponse.success(result, 'Swap request cancelled'));
    } catch (error) {
      next(error);
    }
  }
}

export const swapRequestsController = new SwapRequestsController();
