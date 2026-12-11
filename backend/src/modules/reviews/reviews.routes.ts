import { Router } from 'express';
import { reviewsController } from './reviews.controller.js';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { validate } from '../../middlewares/validate.middleware.js';
import { createReviewSchema } from './reviews.validation.js';

const router = Router();

router.post(
  '/',
  authenticate,
  validate({ body: createReviewSchema }),
  reviewsController.create
);

router.get('/student/:studentId', reviewsController.getForStudent);

export const reviewsRoutes = router;
