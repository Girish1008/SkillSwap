import { Router } from 'express';
import { authController } from './auth.controller.js';
import { validate } from '../../middlewares/validate.middleware.js';
import { registerSchema, loginSchema, updateMeSchema } from './auth.validation.js';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { authRateLimiter } from '../../middlewares/rateLimiter.middleware.js';

const router = Router();

router.post(
  '/register',
  authRateLimiter,
  validate({ body: registerSchema }),
  authController.register
);

router.post(
  '/login',
  authRateLimiter,
  validate({ body: loginSchema }),
  authController.login
);

router.post('/logout', authController.logout);

router.get('/me', authenticate, authController.getMe);

router.patch(
  '/me',
  authenticate,
  validate({ body: updateMeSchema }),
  authController.updateMe
);

export const authRoutes = router;
