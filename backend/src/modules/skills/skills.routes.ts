import { Router } from 'express';
import { skillsController } from './skills.controller.js';
import { authenticate } from '../../middlewares/auth.middleware.js';

const router = Router();

router.get('/', skillsController.getAll);
router.get('/categories', skillsController.getCategories);
router.post('/', authenticate, skillsController.create);

export const skillsRoutes = router;
