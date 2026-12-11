import { describe, test, expect } from '@jest/globals';
import { hashPassword, comparePassword } from '../src/utils/password.js';
import { signToken, verifyToken } from '../src/utils/jwt.js';
import { registerSchema, loginSchema, updateMeSchema } from '../src/modules/auth/auth.validation.js';

describe('Authentication & Security Unit Tests', () => {
  describe('Password Hashing', () => {
    test('hashes password using bcrypt with salt rounds', async () => {
      const password = 'SuperSecretPassword123!';
      const hash = await hashPassword(password);

      expect(hash).not.toBe(password);
      expect(hash).toMatch(/^\$2[aby]\$\d+\$/); // Standard bcrypt hash prefix
    });

    test('verifies valid password against generated hash', async () => {
      const password = 'StudentTamilNadu2026';
      const hash = await hashPassword(password);

      const isValid = await comparePassword(password, hash);
      const isInvalid = await comparePassword('WrongPassword', hash);

      expect(isValid).toBe(true);
      expect(isInvalid).toBe(false);
    });
  });

  describe('JWT Token Operations', () => {
    test('signs and verifies payload securely', () => {
      const payload = {
        userId: 'usr_ceg_12345',
        email: 'kavitha@ceg.annauniv.edu',
        role: 'STUDENT' as const
      };

      const token = signToken(payload);
      expect(typeof token).toBe('string');
      expect(token.split('.')).toHaveLength(3); // Header.Payload.Signature

      const decoded = verifyToken(token);
      expect(decoded.userId).toBe(payload.userId);
      expect(decoded.email).toBe(payload.email);
      expect(decoded.role).toBe(payload.role);
    });

    test('rejects tampered JWT token', () => {
      const payload = {
        userId: 'usr_ceg_12345',
        email: 'kavitha@ceg.annauniv.edu',
        role: 'STUDENT' as const
      };

      const token = signToken(payload);
      const tampered = token.slice(0, -5) + 'xxxxx';

      expect(() => verifyToken(tampered)).toThrow();
    });
  });

  describe('Zod Auth Validation Schemas', () => {
    test('accepts valid registration data with skillsTeach and skillsLearn', () => {
      const validStudent = {
        name: 'Senthil Nathan',
        email: 'senthil@cit.edu.in',
        password: 'securePassword99',
        college: 'Coimbatore Institute of Technology (CIT)',
        department: 'Mechanical Engineering',
        year: '3rd Year',
        city: 'Coimbatore',
        preferredMode: 'BOTH',
        availability: 'Weekends & Evenings',
        skillsTeach: [
          { name: 'SolidWorks', level: 'ADVANCED', category: 'Engineering' }
        ],
        skillsLearn: [
          { name: 'Python', level: 'BEGINNER', category: 'Programming & Tech' }
        ]
      };

      const parsed = registerSchema.safeParse(validStudent);
      expect(parsed.success).toBe(true);
    });

    test('rejects registration missing skills to teach or learn', () => {
      const missingSkills = {
        name: 'Senthil Nathan',
        email: 'senthil@cit.edu.in',
        password: 'securePassword99',
        college: 'CIT Coimbatore',
        department: 'Mechanical',
        year: '3rd Year',
        city: 'Coimbatore',
        skillsTeach: [], // Empty!
        skillsLearn: []  // Empty!
      };

      const parsed = registerSchema.safeParse(missingSkills);
      expect(parsed.success).toBe(false);
      if (!parsed.success) {
        const errorMessages = parsed.error.issues.map(i => i.message);
        expect(errorMessages).toContain('Please specify at least 1 skill you can teach');
      }
    });

    test('rejects short passwords under 6 characters', () => {
      const shortPw = {
        email: 'student@annauniv.edu',
        password: '123'
      };

      const parsed = loginSchema.safeParse(shortPw);
      expect(parsed.success).toBe(true); // login schema accepts min 1

      const registerAttempt = registerSchema.safeParse({
        ...shortPw,
        name: 'John',
        college: 'CEG',
        department: 'IT',
        year: '1',
        city: 'Chennai',
        skillsTeach: [{ name: 'C++' }],
        skillsLearn: [{ name: 'Java' }]
      });
      expect(registerAttempt.success).toBe(false);
    });

    test('validates partial update profile schema', () => {
      const updateData = {
        bio: 'Passionate about mobile apps & Flutter',
        preferredMode: 'ONLINE' as const,
        city: 'Madurai'
      };

      const parsed = updateMeSchema.safeParse(updateData);
      expect(parsed.success).toBe(true);
    });
  });
});
