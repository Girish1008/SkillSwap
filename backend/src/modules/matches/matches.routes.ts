import { Router } from 'express';
import { matchesController } from './matches.controller.js';
import { authenticate } from '../../middlewares/auth.middleware.js';

const router = Router();

router.get('/', authenticate, matchesController.getMatches);

export const matchesRoutes = router;
