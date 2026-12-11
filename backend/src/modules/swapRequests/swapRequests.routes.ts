import { Router } from 'express';
import { swapRequestsController } from './swapRequests.controller.js';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { validate } from '../../middlewares/validate.middleware.js';
import { createSwapRequestSchema } from './swapRequests.validation.js';

const router = Router();

router.use(authenticate);

router.post(
  '/',
  validate({ body: createSwapRequestSchema }),
  swapRequestsController.create
);

router.get('/', swapRequestsController.getAll);

router.post('/:id/accept', swapRequestsController.accept);

router.post('/:id/decline', swapRequestsController.decline);

router.post('/:id/cancel', swapRequestsController.cancel);

export const swapRequestsRoutes = router;
