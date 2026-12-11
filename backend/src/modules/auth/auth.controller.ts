import { Request, Response, NextFunction } from 'express';
import { authService } from './auth.service.js';
import { ApiResponse } from '../../utils/apiResponse.js';
import { env } from '../../config/env.js';

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
};

export class AuthController {
  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const { student, token } = await authService.register(req.body);

      res.cookie('token', token, COOKIE_OPTIONS);

      res.status(201).json(
        ApiResponse.created(
          { student, token },
          'Student account created successfully'
        )
      );
    } catch (error) {
      next(error);
    }
  }

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;
      const { student, token } = await authService.login(email, password);

      res.cookie('token', token, COOKIE_OPTIONS);

      res.status(200).json(
        ApiResponse.success(
          { student, token },
          'Logged in successfully'
        )
      );
    } catch (error) {
      next(error);
    }
  }

  async logout(_req: Request, res: Response, next: NextFunction) {
    try {
      res.clearCookie('token', COOKIE_OPTIONS);
      res.status(200).json(
        ApiResponse.success(null, 'Logged out successfully')
      );
    } catch (error) {
      next(error);
    }
  }

  async getMe(req: Request, res: Response, next: NextFunction) {
    try {
      const student = await authService.getMe(req.user!.id);
      res.status(200).json(
        ApiResponse.success(student, 'Profile retrieved successfully')
      );
    } catch (error) {
      next(error);
    }
  }

  async updateMe(req: Request, res: Response, next: NextFunction) {
    try {
      const updated = await authService.updateMe(req.user!.id, req.body);
      res.status(200).json(
        ApiResponse.success(updated, 'Profile updated successfully')
      );
    } catch (error) {
      next(error);
    }
  }
}

export const authController = new AuthController();
