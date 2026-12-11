import { Router } from 'express';
import { learningRequestsController } from './learningRequests.controller.js';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { validate } from '../../middlewares/validate.middleware.js';
import {
  createLearningRequestSchema,
  proposeTimeSchema
} from './learningRequests.validation.js';

const router = Router();

router.use(authenticate);

router.post(
  '/',
  validate({ body: createLearningRequestSchema }),
  learningRequestsController.create
);

router.get('/', learningRequestsController.getAll);

router.post('/:id/accept', learningRequestsController.accept);

router.post('/:id/decline', learningRequestsController.decline);

router.post(
  '/:id/propose-time',
  validate({ body: proposeTimeSchema }),
  learningRequestsController.proposeTime
);

router.post('/:id/cancel', learningRequestsController.cancel);

export const learningRequestsRoutes = router;
