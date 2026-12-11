import { prisma } from '../../config/prisma.js';
import { DEFAULT_SKILL_CATEGORIES } from '../../constants/skills.js';

export class SkillsService {
  async getAllSkills(category?: string) {
    const skills = await prisma.skill.findMany({
      where: category && category !== 'All Skills' ? { category: { equals: category, mode: 'insensitive' } } : {},
      include: {
        _count: {
          select: {
            teachers: true,
            learners: true
          }
        }
      },
      orderBy: {
        name: 'asc'
      }
    });

    return skills.map(s => ({
      id: s.id,
      name: s.name,
      category: s.category,
      teachersCount: s._count.teachers,
      learnersCount: s._count.learners
    }));
  }

  getCategories() {
    return DEFAULT_SKILL_CATEGORIES;
  }

  async createSkill(name: string, category: string) {
    return prisma.skill.upsert({
      where: { name: name.trim() },
      update: {},
      create: {
        name: name.trim(),
        category: category.trim()
      }
    });
  }
}

export const skillsService = new SkillsService();
