import type { RequestItem } from '../types';
import { MOCK_STUDENTS } from './mockStudents';

export const INITIAL_REQUESTS: RequestItem[] = [
  {
    id: 'req-rec-1',
    type: 'received',
    student: MOCK_STUDENTS[0], // Priya S.
    requestedSkill: 'Python Basics',
    offeredSkill: 'UI/UX Design',
    isSwap: true,
    message: 'Hey Arun! I saw your profile and would love to trade Figma & Design Systems mentorship for hands-on Python scripts. Let me know if this weekend works!',
    preferredTime: 'Saturday, 11:00 AM – 12:00 PM',
    preferredMode: 'Online',
    status: 'Pending',
    createdAt: '2 hours ago'
  },
  {
    id: 'req-rec-2',
    type: 'received',
    student: MOCK_STUDENTS[3], // Aditya M.
    requestedSkill: 'Web Development Basics',
    offeredSkill: 'C++ Competitive Programming',
    isSwap: true,
    message: 'Hi Arun, I need help understanding React component state and Tailwind CSS for my hackathon project. Can help you with DSA problems in return.',
    preferredTime: 'Sunday, 3:00 PM – 4:00 PM',
    preferredMode: 'Online',
    status: 'Pending',
    createdAt: 'Yesterday'
  },
  {
    id: 'req-rec-3',
    type: 'received',
    student: MOCK_STUDENTS[4], // Meera K.
    requestedSkill: 'Python Automation',
    offeredSkill: 'Figma Design',
    isSwap: true,
    message: 'Looking forward to learning Python script basics. I can share full design file setups and guidelines.',
    preferredTime: 'Friday, 5:30 PM – 6:30 PM',
    preferredMode: 'Offline',
    status: 'Accepted',
    createdAt: '3 days ago'
  },
  {
    id: 'req-sent-1',
    type: 'sent',
    student: MOCK_STUDENTS[1], // Karthik V.
    requestedSkill: 'Machine Learning Fundamentals',
    offeredSkill: 'Python Advanced',
    isSwap: true,
    message: 'Hi Karthik, would love to learn more about neural net loss functions and PyTorch workflows!',
    preferredTime: 'Next Monday, 6:00 PM',
    preferredMode: 'Online',
    status: 'Pending',
    createdAt: '1 day ago'
  },
  {
    id: 'req-sent-2',
    type: 'sent',
    student: MOCK_STUDENTS[2], // Sneha R.
    requestedSkill: 'Public Speaking & Presentation',
    offeredSkill: 'Web Development',
    isSwap: true,
    message: 'Hi Sneha, preparing for a national symposium paper presentation. Could use feedback on slide narration and tone modulation.',
    preferredTime: 'Saturday, 10:00 AM',
    preferredMode: 'Online',
    status: 'Accepted',
    createdAt: '4 days ago'
  }
];
