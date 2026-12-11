import { describe, test, expect } from '@jest/globals';
import {
  calculateReciprocalMatches,
  areSkillsMatching,
  calculateAvailabilityOverlap,
  StudentWithSkills
} from '../src/modules/matches/matches.matcher.js';

describe('Deterministic Reciprocal Matching Engine', () => {
  const baseStudentA: StudentWithSkills = {
    id: 'student-a',
    name: 'Kavitha R',
    email: 'kavitha@ceg.annauniv.edu',
    college: 'College of Engineering, Guindy (CEG), Anna University',
    department: 'Computer Science and Engineering',
    year: '3rd Year',
    city: 'Chennai',
    preferredMode: 'BOTH',
    availability: 'Weekends, Saturday & Sunday evenings',
    rating: 4.8,
    reviewsCount: 12,
    completedSessions: 8,
    verified: true,
    skillsTeach: [
      { name: 'React.js', level: 'ADVANCED' },
      { name: 'TypeScript', level: 'INTERMEDIATE' }
    ],
    skillsLearn: [
      { name: 'Python', level: 'BEGINNER' },
      { name: 'Machine Learning', level: 'BEGINNER' }
    ]
  };

  const candidateB_Perfect: StudentWithSkills = {
    id: 'student-b',
    name: 'Dinesh Kumar',
    email: 'dinesh@ceg.annauniv.edu',
    college: 'College of Engineering, Guindy (CEG), Anna University',
    department: 'Information Technology',
    year: '4th Year',
    city: 'Chennai',
    preferredMode: 'BOTH',
    availability: 'Flexible, Saturday & Sunday',
    rating: 4.9,
    reviewsCount: 15,
    completedSessions: 10,
    verified: true,
    skillsTeach: [
      { name: 'Python', level: 'ADVANCED' },
      { name: 'FastAPI', level: 'INTERMEDIATE' }
    ],
    skillsLearn: [
      { name: 'React.js', level: 'BEGINNER' }
    ]
  };

  const candidateC_OneWayOnly: StudentWithSkills = {
    id: 'student-c',
    name: 'Ananya S',
    email: 'ananya@psgtech.edu',
    college: 'PSG College of Technology',
    department: 'ECE',
    year: '2nd Year',
    city: 'Coimbatore',
    preferredMode: 'ONLINE',
    availability: 'Evenings after 6 PM',
    rating: 4.5,
    reviewsCount: 5,
    completedSessions: 4,
    verified: true,
    skillsTeach: [
      { name: 'Guitar', level: 'ADVANCED' }
    ],
    skillsLearn: [
      // Wants React which student A teaches, BUT student A does not want Guitar!
      { name: 'React.js', level: 'BEGINNER' }
    ]
  };

  test('should match two students with reciprocal skills and compute perfect score (100)', () => {
    const matches = calculateReciprocalMatches(baseStudentA, [candidateB_Perfect]);

    expect(matches).toHaveLength(1);
    const match = matches[0];
    expect(match.matchedStudent.id).toBe('student-b');
    expect(match.studentTeachesPeer.skill).toBe('React.js');
    expect(match.peerTeachesStudent.skill).toBe('Python');
    
    // Breakdown: 60 (reciprocal) + 15 (mode) + 15 (same college) + 10 (availability) = 100
    expect(match.breakdown.reciprocalSkills).toBe(60);
    expect(match.breakdown.modeMatch).toBe(15);
    expect(match.breakdown.locationMatch).toBe(15);
    expect(match.breakdown.availabilityMatch).toBe(10);
    expect(match.compatibilityScore).toBe(100);
    expect(match.reasons.length).toBeGreaterThanOrEqual(4);
  });

  test('should NEVER match students when reciprocal condition is not mutually met', () => {
    // Student C wants React from A, but Student A wants Python/ML, not Guitar
    const matches = calculateReciprocalMatches(baseStudentA, [candidateC_OneWayOnly]);
    expect(matches).toHaveLength(0);
  });

  test('should exclude self from candidate matches', () => {
    const matches = calculateReciprocalMatches(baseStudentA, [baseStudentA, candidateB_Perfect]);
    expect(matches).toHaveLength(1);
    expect(matches[0].matchedStudent.id).not.toBe(baseStudentA.id);
  });

  test('should score location and modes accurately for cross-city online pairs', () => {
    const candidateD_CrossCity: StudentWithSkills = {
      id: 'student-d',
      name: 'Praveen M',
      email: 'praveen@tce.edu',
      college: 'Thiagarajar College of Engineering',
      department: 'CSE',
      year: '3rd Year',
      city: 'Madurai',
      preferredMode: 'ONLINE',
      availability: 'Weekdays 9pm',
      rating: 4.6,
      reviewsCount: 8,
      completedSessions: 6,
      verified: true,
      skillsTeach: [
        { name: 'Python', level: 'INTERMEDIATE' }
      ],
      skillsLearn: [
        { name: 'TypeScript', level: 'BEGINNER' }
      ]
    };

    const matches = calculateReciprocalMatches(baseStudentA, [candidateD_CrossCity]);
    expect(matches).toHaveLength(1);
    const match = matches[0];
    
    // Base reciprocal: 60
    expect(match.breakdown.reciprocalSkills).toBe(60);
    // Mode match: BOTH & ONLINE => 15
    expect(match.breakdown.modeMatch).toBe(15);
    // Location match: different city but online supported => 10
    expect(match.breakdown.locationMatch).toBe(10);
    // Availability: Weekends evening vs Weekdays 9pm => 0
    expect(match.breakdown.availabilityMatch).toBe(0);
    // Total: 60 + 15 + 10 + 0 = 85
    expect(match.compatibilityScore).toBe(85);
  });

  test('skill matching helper handles casing, punctuation, and substrings', () => {
    expect(areSkillsMatching('React.js', 'react')).toBe(true);
    expect(areSkillsMatching('Node.js', 'node js')).toBe(true);
    expect(areSkillsMatching('Machine Learning', 'Machine Learning')).toBe(true);
    expect(areSkillsMatching('Guitar', 'Piano')).toBe(false);
  });

  test('availability overlap detects flexible keyword and shared slots', () => {
    expect(calculateAvailabilityOverlap('Flexible timings', 'Weekends').matches).toBe(true);
    expect(calculateAvailabilityOverlap('Saturday and Sunday', 'Weekend evenings').points).toBeGreaterThan(0);
    expect(calculateAvailabilityOverlap('Monday morning', 'Friday evening').matches).toBe(false);
  });
});
