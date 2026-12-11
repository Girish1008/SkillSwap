import { Request, Response, NextFunction } from 'express';
import { studentsService } from './students.service.js';
import { ApiResponse } from '../../utils/apiResponse.js';

export class StudentsController {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const currentUserId = req.user?.id;
      const { students, meta } = await studentsService.listStudents(
        req.query as unknown as Parameters<typeof studentsService.listStudents>[0],
        currentUserId
      );

      res.status(200).json(
        ApiResponse.success(students, 'Students retrieved successfully', meta)
      );
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const student = await studentsService.getStudentById(req.params.id as string);
      res.status(200).json(
        ApiResponse.success(student, 'Student profile retrieved successfully')
      );
    } catch (error) {
      next(error);
    }
  }

  async addSkill(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await studentsService.addSkillToStudent(req.user!.id, req.body);
      res.status(201).json(
        ApiResponse.created(result, 'Skill added to profile')
      );
    } catch (error) {
      next(error);
    }
  }

  async removeSkill(req: Request, res: Response, next: NextFunction) {
    try {
      const { type, skillId } = req.params;
      const result = await studentsService.removeSkillFromStudent(
        req.user!.id,
        type as 'teach' | 'learn',
        skillId as string
      );
      res.status(200).json(
        ApiResponse.success(result, 'Skill removed from profile')
      );
    } catch (error) {
      next(error);
    }
  }
}

export const studentsController = new StudentsController();
