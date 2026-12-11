import { describe, test, expect } from '@jest/globals';
import { createLearningRequestSchema, proposeTimeSchema } from '../src/modules/learningRequests/learningRequests.validation.js';
import { createSwapRequestSchema, proposeSwapTimeSchema } from '../src/modules/swapRequests/swapRequests.validation.js';

describe('Learning & Swap Requests Validation Tests', () => {
  const dummyUUID = '123e4567-e89b-12d3-a456-426614174000';

  describe('Learning Request Schemas', () => {
    test('validates valid learning request body', () => {
      const payload = {
        recipientId: dummyUUID,
        requestedSkill: 'Machine Learning',
        offeredSkill: 'Web Development',
        message: 'Hi! Would love to swap ML mentoring for React development.',
        preferredTime: 'Saturday 4:00 PM',
        preferredMode: 'ONLINE' as const
      };

      const result = createLearningRequestSchema.safeParse(payload);
      expect(result.success).toBe(true);
    });

    test('rejects learning request with invalid UUID format', () => {
      const payload = {
        recipientId: 'not-a-valid-uuid',
        requestedSkill: 'Python',
        preferredTime: 'Tomorrow'
      };

      const result = createLearningRequestSchema.safeParse(payload);
      expect(result.success).toBe(false);
    });

    test('validates proposed alternate time schema', () => {
      const valid = proposeTimeSchema.safeParse({ proposedNewTime: 'Sunday 11:00 AM' });
      const empty = proposeTimeSchema.safeParse({ proposedNewTime: '' });

      expect(valid.success).toBe(true);
      expect(empty.success).toBe(false);
    });
  });

  describe('Skill-Swap Request Schemas', () => {
    test('validates valid reciprocal swap request requiring both offered and requested skills', () => {
      const payload = {
        recipientId: dummyUUID,
        offeredSkill: 'Flutter',
        requestedSkill: 'Node.js',
        message: 'Looking for a clean 1-on-1 reciprocal skill swap session!',
        preferredTime: 'Sunday 6:00 PM',
        preferredMode: 'BOTH' as const
      };

      const result = createSwapRequestSchema.safeParse(payload);
      expect(result.success).toBe(true);
    });

    test('fails when offeredSkill or requestedSkill is missing', () => {
      const missingOffered = {
        recipientId: dummyUUID,
        requestedSkill: 'Node.js',
        preferredTime: 'Sunday 6:00 PM'
      };

      const result = createSwapRequestSchema.safeParse(missingOffered);
      expect(result.success).toBe(false);
    });

    test('validates proposed swap alternate time', () => {
      const valid = proposeSwapTimeSchema.safeParse({ proposedNewTime: 'Next Wednesday 7:00 PM' });
      expect(valid.success).toBe(true);
    });
  });
});
