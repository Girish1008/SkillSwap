import { Router } from 'express';
import { notificationsController } from './notifications.controller.js';
import { authenticate } from '../../middlewares/auth.middleware.js';

const router = Router();

router.use(authenticate);

router.get('/', notificationsController.list);

router.patch('/mark-all-read', notificationsController.markAllAsRead);

router.patch('/:id/read', notificationsController.markAsRead);

export const notificationsRoutes = router;
