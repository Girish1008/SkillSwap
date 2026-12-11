import { Request, Response, NextFunction } from 'express';
import { reviewsService } from './reviews.service.js';
import { ApiResponse } from '../../utils/apiResponse.js';

export class ReviewsController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const review = await reviewsService.createReview(req.user!.id, req.body);
      res.status(201).json(ApiResponse.created(review, 'Review submitted successfully'));
    } catch (error) {
      next(error);
    }
  }

  async getForStudent(req: Request, res: Response, next: NextFunction) {
    try {
      const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
      const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 10;

      const { reviews, meta } = await reviewsService.getReviewsForStudent(
        req.params.studentId as string,
        page,
        limit
      );

      res.status(200).json(ApiResponse.success(reviews, 'Reviews retrieved successfully', meta));
    } catch (error) {
      next(error);
    }
  }
}

export const reviewsController = new ReviewsController();
