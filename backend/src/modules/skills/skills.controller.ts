import { Request, Response, NextFunction } from 'express';
import { skillsService } from './skills.service.js';
import { ApiResponse } from '../../utils/apiResponse.js';

export class SkillsController {
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const category = req.query.category as string | undefined;
      const skills = await skillsService.getAllSkills(category);
      res.status(200).json(ApiResponse.success(skills, 'Skills retrieved successfully'));
    } catch (error) {
      next(error);
    }
  }

  getCategories(_req: Request, res: Response) {
    const categories = skillsService.getCategories();
    res.status(200).json(ApiResponse.success(categories, 'Categories retrieved'));
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, category } = req.body;
      const skill = await skillsService.createSkill(name, category);
      res.status(201).json(ApiResponse.created(skill, 'Skill created successfully'));
    } catch (error) {
      next(error);
    }
  }
}

export const skillsController = new SkillsController();
