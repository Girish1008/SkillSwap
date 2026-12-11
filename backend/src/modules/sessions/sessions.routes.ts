import { Router } from 'express';
import { sessionsController } from './sessions.controller.js';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { validate } from '../../middlewares/validate.middleware.js';
import {
  createSessionSchema,
  rescheduleSessionSchema,
  completeSessionSchema
} from './sessions.validation.js';

const router = Router();

router.use(authenticate);

router.get('/', sessionsController.list);

router.get('/:id', sessionsController.getById);

router.post(
  '/',
  validate({ body: createSessionSchema }),
  sessionsController.create
);

router.patch(
  '/:id/reschedule',
  validate({ body: rescheduleSessionSchema }),
  sessionsController.reschedule
);

router.patch('/:id/cancel', sessionsController.cancel);

router.patch(
  '/:id/complete',
  validate({ body: completeSessionSchema }),
  sessionsController.complete
);

export const sessionsRoutes = router;
