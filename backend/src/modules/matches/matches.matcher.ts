export type SkillLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
export type TeachingMode = 'ONLINE' | 'OFFLINE' | 'BOTH';

export interface SkillEntry {
  name: string;
  category?: string;
  level: SkillLevel;
}

export interface StudentWithSkills {
  id: string;
  name: string;
  email: string;
  avatar?: string | null;
  college: string;
  department: string;
  year: string;
  city: string;
  bio?: string | null;
  preferredMode: TeachingMode;
  availability: string;
  preferredLocation?: string | null;
  rating: number;
  reviewsCount: number;
  completedSessions: number;
  verified: boolean;
  skillsTeach: SkillEntry[];
  skillsLearn: SkillEntry[];
}

export interface MatchScoreBreakdown {
  reciprocalSkills: number;
  modeMatch: number;
  locationMatch: number;
  availabilityMatch: number;
}

export interface ReciprocalMatchResult {
  id: string;
  matchedStudent: {
    id: string;
    name: string;
    avatar?: string | null;
    college: string;
    department: string;
    year: string;
    city: string;
    rating: number;
    reviewsCount: number;
    verified: boolean;
    preferredMode: TeachingMode;
    availability: string;
  };
  studentTeachesPeer: {
    skill: string;
    level: SkillLevel;
  };
  peerTeachesStudent: {
    skill: string;
    level: SkillLevel;
  };
  compatibilityScore: number;
  breakdown: MatchScoreBreakdown;
  reasons: string[];
}

/**
 * Normalizes skill string for robust deterministic comparison
 */
export function normalizeSkill(name: string): string {
  return name.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
}

/**
 * Compares two skill names deterministically
 */
export function areSkillsMatching(skillA: string, skillB: string): boolean {
  const normA = normalizeSkill(skillA);
  const normB = normalizeSkill(skillB);
  if (!normA || !normB) return false;
  return normA === normB || normA.includes(normB) || normB.includes(normA);
}

/**
 * Checks availability text overlap for keyword alignment
 */
export function calculateAvailabilityOverlap(availA: string, availB: string): { matches: boolean; points: number } {
  const textA = availA.toLowerCase();
  const textB = availB.toLowerCase();

  if (textA.includes('flexible') || textB.includes('flexible')) {
    return { matches: true, points: 10 };
  }

  // Weekend overlap: either both mention weekend, or share a specific weekend day, or cross-match
  const mentionsWeekendA = textA.includes('weekend');
  const mentionsWeekendB = textB.includes('weekend');
  const sharedSaturday = textA.includes('saturday') && textB.includes('saturday');
  const sharedSunday = textA.includes('sunday') && textB.includes('sunday');
  const weekendCrossA = mentionsWeekendA && (textB.includes('saturday') || textB.includes('sunday'));
  const weekendCrossB = mentionsWeekendB && (textA.includes('saturday') || textA.includes('sunday'));
  const bothWeekend = mentionsWeekendA && mentionsWeekendB;
  const sharedWeekend = sharedSaturday || sharedSunday || weekendCrossA || weekendCrossB || bothWeekend;

  // Specific weekday matching
  const weekdays = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
  const sharedSpecificDay = weekdays.some(day => textA.includes(day) && textB.includes(day));
  const bothSayWeekday = textA.includes('weekday') && textB.includes('weekday');

  // Time-of-day slots
  const sharedEvening = textA.includes('evening') && textB.includes('evening');
  const sharedMorning = textA.includes('morning') && textB.includes('morning');
  const sharedAfternoon = textA.includes('afternoon') && textB.includes('afternoon');

  let points = 0;
  if (sharedWeekend) points += 6;
  if (sharedSpecificDay || bothSayWeekday) points += 6;
  if (sharedEvening || sharedMorning || sharedAfternoon) points += 4;

  if (points >= 10) return { matches: true, points: 10 };
  if (points > 0) return { matches: true, points };
  return { matches: false, points: 0 };
}

/**
 * Deterministic, rule-based reciprocal skill swap matching engine.
 * STRICT CRITERIA: A reciprocal swap exists if and ONLY if:
 * 1. Student A can teach a skill Student B wants to learn.
 * 2. Student B can teach a skill Student A wants to learn.
 */
export function calculateReciprocalMatches(
  currentStudent: StudentWithSkills,
  candidates: StudentWithSkills[]
): ReciprocalMatchResult[] {
  const matches: ReciprocalMatchResult[] = [];

  for (const peer of candidates) {
    // Exclude the authenticated student from their own matches
    if (peer.id === currentStudent.id) continue;

    // 1. Check: Student A can teach something Student B wants to learn
    let studentTeachesPeer: { skill: string; level: SkillLevel } | null = null;
    for (const aTeach of currentStudent.skillsTeach) {
      for (const bLearn of peer.skillsLearn) {
        if (areSkillsMatching(aTeach.name, bLearn.name)) {
          studentTeachesPeer = { skill: aTeach.name, level: aTeach.level };
          break;
        }
      }
      if (studentTeachesPeer) break;
    }

    // 2. Check: Student B can teach something Student A wants to learn
    let peerTeachesStudent: { skill: string; level: SkillLevel } | null = null;
    for (const bTeach of peer.skillsTeach) {
      for (const aLearn of currentStudent.skillsLearn) {
        if (areSkillsMatching(bTeach.name, aLearn.name)) {
          peerTeachesStudent = { skill: bTeach.name, level: bTeach.level };
          break;
        }
      }
      if (peerTeachesStudent) break;
    }

    // STRICT RULE: Never recommend a reciprocal match unless BOTH skill requirements are satisfied
    if (!studentTeachesPeer || !peerTeachesStudent) {
      continue;
    }

    // Calculate transparent score breakdown (Max: 100)
    const breakdown: MatchScoreBreakdown = {
      reciprocalSkills: 60, // Guaranteed base for mutual reciprocal match
      modeMatch: 0,
      locationMatch: 0,
      availabilityMatch: 0
    };

    const reasons: string[] = [
      `Reciprocal match: You teach ${studentTeachesPeer.skill} (${studentTeachesPeer.level}) and ${peer.name} teaches ${peerTeachesStudent.skill} (${peerTeachesStudent.level}).`
    ];

    // Teaching Mode Compatibility (+15 pts)
    const aMode = currentStudent.preferredMode;
    const bMode = peer.preferredMode;
    if (aMode === 'BOTH' || bMode === 'BOTH' || aMode === bMode) {
      breakdown.modeMatch = 15;
      reasons.push(
        aMode === bMode && aMode !== 'BOTH'
          ? `Identical teaching mode preference (${aMode}).`
          : `Compatible teaching mode preferences (${aMode} & ${bMode}).`
      );
    } else {
      breakdown.modeMatch = 0;
      reasons.push(`Differing mode preferences (${aMode} vs ${bMode}).`);
    }

    // Location / City Compatibility (+15 pts)
    const sameCity = currentStudent.city.toLowerCase() === peer.city.toLowerCase();
    const sameCollege = currentStudent.college.toLowerCase() === peer.college.toLowerCase();

    if (sameCollege) {
      breakdown.locationMatch = 15;
      reasons.push(`Same campus: ${peer.college}. Easy in-person coordination.`);
    } else if (sameCity) {
      breakdown.locationMatch = 15;
      reasons.push(`Same city: ${peer.city}.`);
    } else if (aMode === 'ONLINE' || bMode === 'ONLINE' || aMode === 'BOTH' || bMode === 'BOTH') {
      breakdown.locationMatch = 10;
      reasons.push(`Different cities (${currentStudent.city} vs ${peer.city}), but online collaboration is supported.`);
    } else {
      breakdown.locationMatch = 0;
      reasons.push(`Different cities without active online preference.`);
    }

    // Overlapping Availability (+10 pts)
    const availCheck = calculateAvailabilityOverlap(currentStudent.availability, peer.availability);
    breakdown.availabilityMatch = availCheck.points;
    if (availCheck.matches) {
      reasons.push(`Overlapping schedule availability.`);
    }

    // Bounded deterministic score [0, 100]
    const rawScore =
      breakdown.reciprocalSkills + breakdown.modeMatch + breakdown.locationMatch + breakdown.availabilityMatch;
    const compatibilityScore = Math.min(100, Math.max(0, rawScore));

    matches.push({
      id: `match-${currentStudent.id}-${peer.id}`,
      matchedStudent: {
        id: peer.id,
        name: peer.name,
        avatar: peer.avatar,
        college: peer.college,
        department: peer.department,
        year: peer.year,
        city: peer.city,
        rating: peer.rating,
        reviewsCount: peer.reviewsCount,
        verified: peer.verified,
        preferredMode: peer.preferredMode,
        availability: peer.availability
      },
      studentTeachesPeer,
      peerTeachesStudent,
      compatibilityScore,
      breakdown,
      reasons
    });
  }

  // Deterministically sort descending by compatibilityScore, then by peer rating, then by name
  return matches.sort((a, b) => {
    if (b.compatibilityScore !== a.compatibilityScore) {
      return b.compatibilityScore - a.compatibilityScore;
    }
    if (b.matchedStudent.rating !== a.matchedStudent.rating) {
      return b.matchedStudent.rating - a.matchedStudent.rating;
    }
    return a.matchedStudent.name.localeCompare(b.matchedStudent.name);
  });
}
