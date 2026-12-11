import type { StudentProfile, SkillSwapMatch, SkillItem } from '../types';

/**
 * Normalizes skill strings for matching comparison
 */
function normalize(str: string): string {
  return str.toLowerCase().replace(/[^a-z0-9]/g, '');
}

/**
 * Checks if two skill names match or have strong keyword overlap
 */
function isSkillMatch(a: string, b: string): boolean {
  const normA = normalize(a);
  const normB = normalize(b);
  if (!normA || !normB) return false;
  return normA === normB || normA.includes(normB) || normB.includes(normA);
}

/**
 * Dynamically computes reciprocal and high-affinity skill swap matches
 * for a user based on the skills they teach and the skills they want to learn.
 */
export function generateMatchesForUser(
  currentUser: StudentProfile,
  allStudents: StudentProfile[]
): SkillSwapMatch[] {
  const matches: SkillSwapMatch[] = [];

  for (const peer of allStudents) {
    if (peer.id === currentUser.id) continue;

    // 1. Peer teaches something user wants to learn
    let peerTeachesUserLearns: { peerSkill: SkillItem; userSkill: SkillItem } | null = null;
    for (const pTeach of peer.skillsTeach) {
      for (const uLearn of currentUser.skillsLearn) {
        if (isSkillMatch(pTeach.name, uLearn.name)) {
          peerTeachesUserLearns = { peerSkill: pTeach, userSkill: uLearn };
          break;
        }
      }
      if (peerTeachesUserLearns) break;
    }

    // 2. User teaches something peer wants to learn
    let userTeachesPeerLearns: { userSkill: SkillItem; peerSkill: SkillItem } | null = null;
    for (const uTeach of currentUser.skillsTeach) {
      for (const pLearn of peer.skillsLearn) {
        if (isSkillMatch(uTeach.name, pLearn.name)) {
          userTeachesPeerLearns = { userSkill: uTeach, peerSkill: pLearn };
          break;
        }
      }
      if (userTeachesPeerLearns) break;
    }

    // Case A: Perfect Reciprocal 2-way Match
    if (peerTeachesUserLearns && userTeachesPeerLearns) {
      matches.push({
        id: `swap-match-${currentUser.id}-${peer.id}`,
        student: peer,
        teaches: peerTeachesUserLearns.peerSkill.name,
        teachesLevel: peerTeachesUserLearns.peerSkill.level,
        wantsToLearn: userTeachesPeerLearns.userSkill.name,
        wantsToLearnLevel: userTeachesPeerLearns.peerSkill.level,
        matchPercentage: Math.min(98, 90 + Math.floor(Math.random() * 8)),
        explanation: `${peer.name} can teach you ${peerTeachesUserLearns.peerSkill.name} in exchange for your ${userTeachesPeerLearns.userSkill.name} expertise. Perfect mutual swap!`,
        preferredMode: peer.preferredMode,
        availability: peer.availability || 'Weekends & Evenings'
      });
      continue;
    }

    // Case B: Peer teaches something user wants
    if (peerTeachesUserLearns) {
      const offeredSkill = currentUser.skillsTeach[0]?.name || 'Mentorship';
      matches.push({
        id: `swap-match-${currentUser.id}-${peer.id}`,
        student: peer,
        teaches: peerTeachesUserLearns.peerSkill.name,
        teachesLevel: peerTeachesUserLearns.peerSkill.level,
        wantsToLearn: offeredSkill,
        wantsToLearnLevel: 'Beginner',
        matchPercentage: 84 + Math.floor(Math.random() * 6),
        explanation: `${peer.name} specializes in ${peerTeachesUserLearns.peerSkill.name} which matches your learning goals.`,
        preferredMode: peer.preferredMode,
        availability: peer.availability || 'Flexible schedule'
      });
      continue;
    }

    // Case C: User teaches something peer wants
    if (userTeachesPeerLearns) {
      const peerOffers = peer.skillsTeach[0]?.name || 'Peer Coaching';
      matches.push({
        id: `swap-match-${currentUser.id}-${peer.id}`,
        student: peer,
        teaches: peerOffers,
        teachesLevel: peer.skillsTeach[0]?.level || 'Intermediate',
        wantsToLearn: userTeachesPeerLearns.userSkill.name,
        wantsToLearnLevel: userTeachesPeerLearns.peerSkill.level,
        matchPercentage: 80 + Math.floor(Math.random() * 7),
        explanation: `${peer.name} is looking to learn ${userTeachesPeerLearns.userSkill.name} and can offer ${peerOffers} in return.`,
        preferredMode: peer.preferredMode,
        availability: peer.availability || 'Evenings & Weekends'
      });
      continue;
    }

    // Case D: Complementary match (matching categories or high peer rating)
    const categoryOverlap = currentUser.skillsLearn.some(sl =>
      peer.skillsTeach.some(st => st.category === sl.category)
    );
    if (categoryOverlap && peer.skillsTeach.length > 0 && currentUser.skillsTeach.length > 0) {
      const topTeach = peer.skillsTeach[0];
      const topUserTeach = currentUser.skillsTeach[0];
      matches.push({
        id: `swap-match-${currentUser.id}-${peer.id}`,
        student: peer,
        teaches: topTeach.name,
        teachesLevel: topTeach.level,
        wantsToLearn: topUserTeach.name,
        wantsToLearnLevel: 'Beginner',
        matchPercentage: 72 + Math.floor(Math.random() * 8),
        explanation: `${peer.name} teaches ${topTeach.name} in ${topTeach.category}, closely matching your field of interest.`,
        preferredMode: peer.preferredMode,
        availability: peer.availability || 'Weekends'
      });
    }
  }

  // If no matches found (e.g. very unique skills), provide friendly top peers
  if (matches.length === 0 && allStudents.length > 0) {
    for (const peer of allStudents.slice(0, 3)) {
      if (peer.id === currentUser.id) continue;
      const peerTeach = peer.skillsTeach[0]?.name || 'Skill Mentorship';
      const userTeach = currentUser.skillsTeach[0]?.name || 'Knowledge Sharing';
      matches.push({
        id: `swap-match-${currentUser.id}-${peer.id}`,
        student: peer,
        teaches: peerTeach,
        teachesLevel: peer.skillsTeach[0]?.level || 'Intermediate',
        wantsToLearn: userTeach,
        wantsToLearnLevel: 'Beginner',
        matchPercentage: 75,
        explanation: `${peer.name} from ${peer.college.split(',')[0]} is active and open to exploratory skill swaps.`,
        preferredMode: peer.preferredMode,
        availability: peer.availability || 'Weekends'
      });
    }
  }

  return matches.sort((a, b) => b.matchPercentage - a.matchPercentage);
}
