import { Router } from 'express';
import { studentsController } from './students.controller.js';
import { validate } from '../../middlewares/validate.middleware.js';
import { queryStudentsSchema, addSkillSchema } from './students.validation.js';
import { authenticate } from '../../middlewares/auth.middleware.js';

const router = Router();

// Optional authentication to exclude current user from discovery results
router.get(
  '/',
  (req, res, next) => {
    // Attempt optional authentication without throwing
    if (req.cookies?.token || req.headers.authorization) {
      authenticate(req, res, () => next());
    } else {
      next();
    }
  },
  validate({ query: queryStudentsSchema }),
  studentsController.list
);

router.get('/:id', studentsController.getById);

router.post(
  '/skills',
  authenticate,
  validate({ body: addSkillSchema }),
  studentsController.addSkill
);

router.delete(
  '/skills/:type/:skillId',
  authenticate,
  studentsController.removeSkill
);

export const studentsRoutes = router;
