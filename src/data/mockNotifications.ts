import type { NotificationItem } from '../types';

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'New Skill Swap Request',
    description: 'Priya S. proposed a skill swap: UI/UX Design for Python Basics.',
    timestamp: '2 hours ago',
    read: false,
    link: '/requests'
  },
  {
    id: 'notif-2',
    title: 'Upcoming Session Reminder',
    description: 'Your session with Priya S. (Python Basics) is scheduled for 12 August at 10:00 AM.',
    timestamp: '5 hours ago',
    read: false,
    link: '/sessions'
  },
  {
    id: 'notif-3',
    title: 'Request Accepted',
    description: 'Sneha R. accepted your request for Public Speaking practice.',
    timestamp: 'Yesterday',
    read: true,
    link: '/requests'
  }
];
