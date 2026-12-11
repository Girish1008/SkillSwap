export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface SkillItem {
  id: string;
  name: string;
  level: SkillLevel;
  category: string;
}

export type TeachingMode = 'Online' | 'Offline' | 'Both';

export interface StudentProfile {
  id: string;
  name: string;
  avatar: string;
  college: string;
  department: string;
  year: string;
  city: string;
  email: string;
  verified: boolean;
  bio: string;
  skillsTeach: SkillItem[];
  skillsLearn: SkillItem[];
  rating: number;
  reviewsCount: number;
  completedSessions: number;
  preferredMode: TeachingMode;
  availability: string;
  isComplete?: boolean;
}

export interface SkillSwapMatch {
  id: string;
  student: StudentProfile;
  teaches: string;
  teachesLevel: SkillLevel;
  wantsToLearn: string;
  wantsToLearnLevel: SkillLevel;
  matchPercentage: number;
  explanation: string;
  preferredMode: TeachingMode;
  availability: string;
}

export type RequestStatus = 'Pending' | 'Accepted' | 'Declined' | 'Scheduled' | 'Completed' | 'Cancelled';

export interface RequestItem {
  id: string;
  type: 'received' | 'sent';
  student: StudentProfile;
  requestedSkill: string;
  offeredSkill?: string;
  isSwap: boolean;
  message: string;
  preferredTime: string;
  preferredMode: 'Online' | 'Offline';
  status: RequestStatus;
  createdAt: string;
  proposedNewTime?: string;
}

export type SessionStatus = 'Confirmed' | 'Completed' | 'Cancelled';

export interface SessionItem {
  id: string;
  skill: string;
  partner: StudentProfile;
  date: string;
  time: string;
  mode: 'Online' | 'Offline';
  locationOrLink: string;
  status: SessionStatus;
  rating?: number;
  review?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  link?: string;
}

export interface UserAccount {
  email: string;
  password?: string;
  profile: StudentProfile;
  createdAt: string;
}
