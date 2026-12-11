import { Request, Response, NextFunction } from 'express';
import { adminService } from './admin.service.js';
import { ApiResponse } from '../../utils/apiResponse.js';

export class AdminController {
  async getStats(_req: Request, res: Response, next: NextFunction) {
    try {
      const stats = await adminService.getDashboardStats();
      res.status(200).json(ApiResponse.success(stats, 'Admin platform statistics retrieved'));
    } catch (error) {
      next(error);
    }
  }

  async verifyStudent(req: Request, res: Response, next: NextFunction) {
    try {
      const { verified } = req.body;
      const result = await adminService.setStudentVerification(req.params.id as string, Boolean(verified));
      res.status(200).json(ApiResponse.success(result, 'Student verification updated'));
    } catch (error) {
      next(error);
    }
  }
}

export const adminController = new AdminController();
