import type { SessionItem } from '../types';
import { MOCK_STUDENTS } from './mockStudents';

export const INITIAL_SESSIONS: SessionItem[] = [
  {
    id: 'session-1',
    skill: 'Python Basics',
    partner: MOCK_STUDENTS[0], // Priya S.
    date: '12 August',
    time: '10:00 AM – 11:00 AM',
    mode: 'Online',
    locationOrLink: 'Google Meet (meet.google.com/ssw-arun-priya)',
    status: 'Confirmed'
  },
  {
    id: 'session-2',
    skill: 'UI/UX Wireframing & Figma',
    partner: MOCK_STUDENTS[4], // Meera K.
    date: '16 August',
    time: '4:00 PM – 5:30 PM',
    mode: 'Offline',
    locationOrLink: 'Central Library Discussion Room 3, CEG Anna University',
    status: 'Confirmed'
  },
  {
    id: 'session-3',
    skill: 'Spoken English & Debate Prep',
    partner: MOCK_STUDENTS[2], // Sneha R.
    date: '04 August',
    time: '5:00 PM – 6:00 PM',
    mode: 'Online',
    locationOrLink: 'Zoom Call (Ended)',
    status: 'Completed',
    rating: 5,
    review: 'Fantastic session! Sneha helped refine my intonation and speech flow for the inter-college symposium. Highly recommended peer mentor.'
  },
  {
    id: 'session-4',
    skill: 'Data Structures: Graphs & Trees',
    partner: MOCK_STUDENTS[3], // Aditya M.
    date: '28 July',
    time: '2:00 PM – 3:30 PM',
    mode: 'Online',
    locationOrLink: 'Google Meet (Ended)',
    status: 'Completed',
    rating: 5,
    review: 'Crystal clear explanation of Dijkstra and BFS traversal algorithms.'
  },
  {
    id: 'session-5',
    skill: 'Premiere Pro Timeline & Transitions',
    partner: MOCK_STUDENTS[5], // Rohan P.
    date: '22 July',
    time: '3:00 PM – 4:00 PM',
    mode: 'Offline',
    locationOrLink: 'SSN Food Court Lounge',
    status: 'Cancelled'
  }
];
