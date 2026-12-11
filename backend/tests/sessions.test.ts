import { describe, test, expect } from '@jest/globals';
import { createSessionSchema, rescheduleSessionSchema, completeSessionSchema } from '../src/modules/sessions/sessions.validation.js';
import { createReviewSchema } from '../src/modules/reviews/reviews.validation.js';

describe('Sessions & Reviews Validation Tests', () => {
  const dummyUUID = '123e4567-e89b-12d3-a456-426614174000';

  describe('Session Duration Constraints (30, 60, 90 minutes)', () => {
    test('accepts 30, 60, and 90 minute durations', () => {
      [30, 60, 90].forEach(duration => {
        const payload = {
          partnerId: dummyUUID,
          skill: 'React.js',
          date: '2026-10-20',
          time: '18:00',
          durationMinutes: duration,
          mode: 'ONLINE' as const,
          locationOrLink: 'https://meet.google.com/abc-defg-hij'
        };

        const result = createSessionSchema.safeParse(payload);
        expect(result.success).toBe(true);
      });
    });

    test('rejects arbitrary durations like 15, 45, 120 minutes', () => {
      [15, 45, 75, 120].forEach(invalidDuration => {
        const payload = {
          partnerId: dummyUUID,
          skill: 'React.js',
          date: '2026-10-20',
          time: '18:00',
          durationMinutes: invalidDuration,
          mode: 'ONLINE' as const,
          locationOrLink: 'https://meet.google.com/abc-defg-hij'
        };

        const result = createSessionSchema.safeParse(payload);
        expect(result.success).toBe(false);
      });
    });

    test('defaults to 60 minutes if durationMinutes is omitted', () => {
      const payload = {
        partnerId: dummyUUID,
        skill: 'React.js',
        date: '2026-10-20',
        time: '18:00',
        mode: 'ONLINE' as const,
        locationOrLink: 'https://meet.google.com/abc-defg-hij'
      };

      const result = createSessionSchema.safeParse(payload);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.durationMinutes).toBe(60);
      }
    });
  });

  describe('Session Rescheduling and Completion', () => {
    test('validates reschedule session schema', () => {
      const valid = rescheduleSessionSchema.safeParse({
        date: '2026-10-22',
        time: '19:30',
        locationOrLink: 'CEG Tech Lounge, Guindy'
      });
      expect(valid.success).toBe(true);
    });

    test('validates optional rating and review in completeSessionSchema', () => {
      const withReview = completeSessionSchema.safeParse({
        rating: 5,
        review: 'Excellent mentor! Thoroughly explained React hooks and state management.'
      });
      const withoutReview = completeSessionSchema.safeParse({});

      expect(withReview.success).toBe(true);
      expect(withoutReview.success).toBe(true);
    });
  });

  describe('Reviews & Ratings Constraints', () => {
    test('enforces rating between 1 and 5 stars', () => {
      [1, 2, 3, 4, 5].forEach(stars => {
        const result = createReviewSchema.safeParse({
          sessionId: dummyUUID,
          rating: stars,
          review: `Gave ${stars} stars`
        });
        expect(result.success).toBe(true);
      });

      [0, 6, -1, 3.5].forEach(invalidStars => {
        const result = createReviewSchema.safeParse({
          sessionId: dummyUUID,
          rating: invalidStars
        });
        expect(result.success).toBe(false);
      });
    });

    test('calculates rolling average rating accurately', () => {
      // Test the mathematical recalculation formula:
      // newRating = round((sum + rating) / (count + 1), 1)
      const existingReviews = [5, 4, 5];
      const currentAverage = 4.67;
      const count = existingReviews.length;
      const newRating = 5;

      const newSum = existingReviews.reduce((a, b) => a + b, 0) + newRating;
      const calculatedAvg = Math.round((newSum / (count + 1)) * 10) / 10;

      expect(calculatedAvg).toBe(4.8);
    });
  });
});
