import type { StudentProfile, SkillSwapMatch } from '../types';

export const CURRENT_STUDENT: StudentProfile = {
  id: 'student-arun',
  name: 'Arun K.',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  college: 'Anna University, Chennai',
  department: 'Computer Science and Engineering',
  year: '3rd Year',
  city: 'Chennai',
  email: 'arun.k@ceg.annauniv.edu',
  verified: true,
  bio: 'Pre-final year CSE student passionate about full-stack web development and Python scripting. Looking to learn product design principles and creative media.',
  skillsTeach: [
    { id: 'st-1', name: 'Python', level: 'Advanced', category: 'Programming & Tech' },
    { id: 'st-2', name: 'Web Development', level: 'Intermediate', category: 'Programming & Tech' }
  ],
  skillsLearn: [
    { id: 'sl-1', name: 'UI/UX Design', level: 'Beginner', category: 'Design & Creative' },
    { id: 'sl-2', name: 'Video Editing', level: 'Beginner', category: 'Design & Creative' }
  ],
  rating: 4.9,
  reviewsCount: 12,
  completedSessions: 8,
  preferredMode: 'Both',
  availability: 'Weekends & Weekday evenings (after 5 PM)',
  isComplete: true
};

export const MOCK_STUDENTS: StudentProfile[] = [
  {
    id: 'student-priya',
    name: 'Priya S.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250',
    college: 'Anna University, Chennai',
    department: 'Information Technology',
    year: '3rd Year',
    city: 'Chennai',
    email: 'priya.s@annauniv.edu',
    verified: true,
    bio: 'Product design enthusiast and Figma educator at college tech club. Want to learn Python for automating design handoffs and data analytics.',
    skillsTeach: [
      { id: 'pst-1', name: 'UI/UX Design', level: 'Advanced', category: 'Design & Creative' },
      { id: 'pst-2', name: 'Figma Prototyping', level: 'Advanced', category: 'Design & Creative' }
    ],
    skillsLearn: [
      { id: 'psl-1', name: 'Python', level: 'Beginner', category: 'Programming & Tech' },
      { id: 'psl-2', name: 'Data Analysis', level: 'Beginner', category: 'Data Science & AI' }
    ],
    rating: 4.9,
    reviewsCount: 21,
    completedSessions: 16,
    preferredMode: 'Online',
    availability: 'Saturdays & Sundays (10 AM - 4 PM)'
  },
  {
    id: 'student-karthik',
    name: 'Karthik V.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    college: 'SSN College of Engineering',
    department: 'Artificial Intelligence & DS',
    year: '4th Year',
    city: 'Chennai',
    email: 'karthik.v@ssn.edu.in',
    verified: true,
    bio: 'Published author in student ML conferences. Building computer vision apps. Seeking mentorship in Premiere Pro & DaVinci Resolve for research demos.',
    skillsTeach: [
      { id: 'kst-1', name: 'Machine Learning', level: 'Advanced', category: 'Data Science & AI' },
      { id: 'kst-2', name: 'Deep Learning with PyTorch', level: 'Intermediate', category: 'Data Science & AI' }
    ],
    skillsLearn: [
      { id: 'ksl-1', name: 'Video Editing', level: 'Beginner', category: 'Design & Creative' },
      { id: 'ksl-2', name: 'Motion Graphics', level: 'Beginner', category: 'Design & Creative' }
    ],
    rating: 4.8,
    reviewsCount: 15,
    completedSessions: 11,
    preferredMode: 'Both',
    availability: 'Friday & Saturday evenings'
  },
  {
    id: 'student-sneha',
    name: 'Sneha R.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=250',
    college: 'PSG College of Technology',
    department: 'English & Soft Skills Dept',
    year: '2nd Year',
    city: 'Coimbatore',
    email: 'sneha.r@psgtech.ac.in',
    verified: true,
    bio: 'Debate society secretary and IELTS 8.5 achiever. Excited to teach conversational fluency, accent modulation, and learn web building basics.',
    skillsTeach: [
      { id: 'sst-1', name: 'Spoken English', level: 'Advanced', category: 'Communication & Languages' },
      { id: 'sst-2', name: 'Public Speaking', level: 'Advanced', category: 'Communication & Languages' }
    ],
    skillsLearn: [
      { id: 'ssl-1', name: 'Web Development', level: 'Beginner', category: 'Programming & Tech' },
      { id: 'ssl-2', name: 'HTML & CSS', level: 'Beginner', category: 'Programming & Tech' }
    ],
    rating: 4.9,
    reviewsCount: 28,
    completedSessions: 22,
    preferredMode: 'Online',
    availability: 'Daily 6 PM - 8 PM'
  },
  {
    id: 'student-aditya',
    name: 'Aditya M.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
    college: 'VIT Chennai',
    department: 'Computer Science',
    year: '3rd Year',
    city: 'Chennai',
    email: 'aditya.m@vit.ac.in',
    verified: true,
    bio: 'LeetCode 500+ solved. Teaching core data structures, algorithms, and C++ competitive coding to junior peers.',
    skillsTeach: [
      { id: 'ast-1', name: 'Python', level: 'Advanced', category: 'Programming & Tech' },
      { id: 'ast-2', name: 'DSA', level: 'Advanced', category: 'Programming & Tech' },
      { id: 'ast-3', name: 'C++', level: 'Advanced', category: 'Programming & Tech' }
    ],
    skillsLearn: [
      { id: 'asl-1', name: 'System Design', level: 'Intermediate', category: 'Programming & Tech' },
      { id: 'asl-2', name: 'Cloud Computing (AWS)', level: 'Beginner', category: 'Programming & Tech' }
    ],
    rating: 4.9,
    reviewsCount: 18,
    completedSessions: 14,
    preferredMode: 'Online',
    availability: 'Sunday mornings & Wednesday evenings'
  },
  {
    id: 'student-meera',
    name: 'Meera K.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    college: 'Anna University, Chennai',
    department: 'Media Sciences',
    year: '4th Year',
    city: 'Chennai',
    email: 'meera.k@annauniv.edu',
    verified: true,
    bio: 'Visual designer and design systems contributor. Specializes in typography, accessible color theory, and high-fidelity wireframing.',
    skillsTeach: [
      { id: 'mst-1', name: 'Figma', level: 'Advanced', category: 'Design & Creative' },
      { id: 'mst-2', name: 'UI/UX', level: 'Advanced', category: 'Design & Creative' }
    ],
    skillsLearn: [
      { id: 'msl-1', name: 'React Basics', level: 'Beginner', category: 'Programming & Tech' }
    ],
    rating: 4.8,
    reviewsCount: 14,
    completedSessions: 9,
    preferredMode: 'Both',
    availability: 'Weekends (Flexible)'
  },
  {
    id: 'student-rohan',
    name: 'Rohan P.',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=250',
    college: 'SSN College of Engineering',
    department: 'Electrical & Electronics',
    year: '2nd Year',
    city: 'Chennai',
    email: 'rohan.p@ssn.edu.in',
    verified: true,
    bio: 'Freelance video editor for campus cultural fests and YouTube channels. Passionate about pacing, storytelling, and sound design.',
    skillsTeach: [
      { id: 'rst-1', name: 'Video Editing', level: 'Advanced', category: 'Design & Creative' },
      { id: 'rst-2', name: 'Premiere Pro', level: 'Advanced', category: 'Design & Creative' }
    ],
    skillsLearn: [
      { id: 'rsl-1', name: 'Python for Automation', level: 'Beginner', category: 'Programming & Tech' }
    ],
    rating: 4.7,
    reviewsCount: 9,
    completedSessions: 7,
    preferredMode: 'Offline',
    availability: 'Campus library, Saturdays 2 PM - 5 PM'
  },
  {
    id: 'student-divya',
    name: 'Divya S.',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250',
    college: 'St. Joseph\'s College of Engineering',
    department: 'Management Studies',
    year: '3rd Year',
    city: 'Chennai',
    email: 'divya.s@stjosephs.ac.in',
    verified: true,
    bio: 'State-level youth parliament orator and TEDx student curator. Coaching students on stage fear, vocal modulation, and presentation pitch decks.',
    skillsTeach: [
      { id: 'dst-1', name: 'Public Speaking', level: 'Advanced', category: 'Communication & Languages' },
      { id: 'dst-2', name: 'Pitch Presentation', level: 'Intermediate', category: 'Business & Marketing' }
    ],
    skillsLearn: [
      { id: 'dsl-1', name: 'Canva & Pitch Deck Design', level: 'Intermediate', category: 'Design & Creative' },
      { id: 'dsl-2', name: 'Excel Analytics', level: 'Beginner', category: 'Data Science & AI' }
    ],
    rating: 4.9,
    reviewsCount: 22,
    completedSessions: 19,
    preferredMode: 'Both',
    availability: 'Thursdays & Sundays 5 PM - 7 PM'
  },
  {
    id: 'student-naveen',
    name: 'Naveen Raj',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=250',
    college: 'Thiagarajar College of Engineering',
    department: 'Mechanical Engineering',
    year: '3rd Year',
    city: 'Madurai',
    email: 'naveen.r@tce.edu',
    verified: true,
    bio: 'CAD/3D modeling enthusiast teaching SolidWorks and looking to learn algorithmic trading and Python basics.',
    skillsTeach: [
      { id: 'nst-1', name: '3D Modeling (CAD)', level: 'Advanced', category: 'Academics & Core Engineering' }
    ],
    skillsLearn: [
      { id: 'nsl-1', name: 'Python Basics', level: 'Beginner', category: 'Programming & Tech' }
    ],
    rating: 4.8,
    reviewsCount: 8,
    completedSessions: 6,
    preferredMode: 'Online',
    availability: 'Weekends 11 AM - 1 PM'
  }
];

export const INITIAL_SWAP_MATCHES: SkillSwapMatch[] = [
  {
    id: 'swap-1',
    student: MOCK_STUDENTS[0],
    teaches: 'UI/UX Design',
    teachesLevel: 'Advanced',
    wantsToLearn: 'Python',
    wantsToLearnLevel: 'Beginner',
    matchPercentage: 92,
    explanation: 'Priya can teach you industry-standard UI/UX & Figma in exchange for your Python programming expertise.',
    preferredMode: 'Online',
    availability: 'Saturdays & Sundays (10 AM - 4 PM)'
  },
  {
    id: 'swap-2',
    student: MOCK_STUDENTS[1],
    teaches: 'Machine Learning',
    teachesLevel: 'Advanced',
    wantsToLearn: 'Video Editing',
    wantsToLearnLevel: 'Beginner',
    matchPercentage: 88,
    explanation: 'Karthik offers deep Machine Learning hands-on sessions and is keen to exchange with creative skills.',
    preferredMode: 'Both',
    availability: 'Friday & Saturday evenings'
  },
  {
    id: 'swap-3',
    student: MOCK_STUDENTS[2],
    teaches: 'Spoken English',
    teachesLevel: 'Advanced',
    wantsToLearn: 'Web Development',
    wantsToLearnLevel: 'Beginner',
    matchPercentage: 85,
    explanation: 'Sneha provides one-on-one English fluency and presentation practice in exchange for your web dev fundamentals.',
    preferredMode: 'Online',
    availability: 'Daily 6 PM - 8 PM'
  }
];
