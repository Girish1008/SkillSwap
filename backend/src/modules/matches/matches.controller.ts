import { Request, Response, NextFunction } from 'express';
import { matchesService } from './matches.service.js';
import { ApiResponse } from '../../utils/apiResponse.js';

export class MatchesController {
  async getMatches(req: Request, res: Response, next: NextFunction) {
    try {
      const mode = req.query.mode as 'ONLINE' | 'OFFLINE' | 'BOTH' | undefined;
      const city = req.query.city as string | undefined;
      const minScore = req.query.minScore ? parseInt(req.query.minScore as string, 10) : undefined;

      const matches = await matchesService.getReciprocalMatches(req.user!.id, {
        mode,
        city,
        minScore
      });

      res.status(200).json(
        ApiResponse.success(
          matches,
          `Found ${matches.length} deterministic reciprocal skill swap matches`
        )
      );
    } catch (error) {
      next(error);
    }
  }
}

export const matchesController = new MatchesController();
