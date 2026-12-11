import React, { createContext, useContext, useEffect, useState } from 'react';
import type {
  StudentProfile,
  SkillSwapMatch,
  RequestItem,
  SessionItem,
  NotificationItem,
  SkillItem,
  UserAccount
} from '../types';
import { CURRENT_STUDENT, MOCK_STUDENTS, INITIAL_SWAP_MATCHES } from '../data/mockStudents';
import { INITIAL_REQUESTS } from '../data/mockRequests';
import { INITIAL_SESSIONS } from '../data/mockSessions';
import { INITIAL_NOTIFICATIONS } from '../data/mockNotifications';
import { generateMatchesForUser } from '../utils/matching';

interface AppContextType {
  currentStudent: StudentProfile;
  updateProfile: (updated: Partial<StudentProfile>) => void;
  toggleProfileCompletion: () => void;
  addSkill: (type: 'teach' | 'learn', skill: Omit<SkillItem, 'id'>) => void;
  removeSkill: (type: 'teach' | 'learn', skillId: string) => void;
  editSkill: (type: 'teach' | 'learn', skillId: string, updated: Omit<SkillItem, 'id'>) => void;
  students: StudentProfile[];
  swapMatches: SkillSwapMatch[];
  requests: RequestItem[];
  acceptRequest: (id: string) => void;
  declineRequest: (id: string) => void;
  cancelRequest: (id: string) => void;
  proposeNewTime: (id: string, newTime: string) => void;
  createRequest: (req: {
    student: StudentProfile;
    requestedSkill: string;
    offeredSkill?: string;
    isSwap: boolean;
    message: string;
    preferredTime: string;
    preferredMode: 'Online' | 'Offline';
  }) => void;
  sessions: SessionItem[];
  rescheduleSession: (id: string, newDate: string, newTime: string) => void;
  cancelSession: (id: string) => void;
  completeSession: (id: string, rating: number, review: string) => void;
  notifications: NotificationItem[];
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  unreadNotificationsCount: number;
  globalSearch: string;
  setGlobalSearch: (search: string) => void;
  resetDemoData: () => void;
  accounts: UserAccount[];
  isAuthenticated: boolean;
  registerUser: (
    data: {
      name: string;
      email: string;
      college: string;
      department: string;
      year: string;
      city: string;
      bio: string;
      preferredMode: 'Online' | 'Offline' | 'Both';
      availability: string;
      skillsTeach: SkillItem[];
      skillsLearn: SkillItem[];
      avatar?: string;
    },
    password?: string
  ) => StudentProfile;
  loginUser: (email: string, password?: string) => boolean;
  logoutUser: () => void;
  switchAccount: (email: string) => void;
  // Modal Helpers
  selectedStudent: StudentProfile | null;
  setSelectedStudent: (student: StudentProfile | null) => void;
  selectedSwap: SkillSwapMatch | null;
  setSelectedSwap: (swap: SkillSwapMatch | null) => void;
  selectedSession: SessionItem | null;
  setSelectedSession: (session: SessionItem | null) => void;
  selectedRequestToLearn: { student: StudentProfile; initialSkill?: string } | null;
  setSelectedRequestToLearn: (data: { student: StudentProfile; initialSkill?: string } | null) => void;
  isLogoutModalOpen: boolean;
  setIsLogoutModalOpen: (open: boolean) => void;
  isEditProfileModalOpen: boolean;
  setIsEditProfileModalOpen: (open: boolean) => void;
  isAddSkillModalOpen: { type: 'teach' | 'learn' } | null;
  setIsAddSkillModalOpen: (data: { type: 'teach' | 'learn' } | null) => void;
  isRescheduleModalOpen: boolean;
  setIsRescheduleModalOpen: (open: boolean) => void;
  isFeedbackModalOpen: boolean;
  setIsFeedbackModalOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentStudent, setCurrentStudent] = useState<StudentProfile>(() => {
    const saved = localStorage.getItem('skillswap_user_profile');
    return saved ? JSON.parse(saved) : CURRENT_STUDENT;
  });

  const [accounts, setAccounts] = useState<UserAccount[]>(() => {
    const saved = localStorage.getItem('skillswap_registered_accounts');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return [
      {
        email: CURRENT_STUDENT.email,
        password: 'password123',
        profile: CURRENT_STUDENT,
        createdAt: 'Demo Account'
      }
    ];
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const saved = localStorage.getItem('skillswap_is_authenticated');
    return saved !== null ? saved === 'true' : true;
  });

  const [students] = useState<StudentProfile[]>(MOCK_STUDENTS);

  const [swapMatches, setSwapMatches] = useState<SkillSwapMatch[]>(() => {
    const saved = localStorage.getItem('skillswap_matches');
    return saved ? JSON.parse(saved) : INITIAL_SWAP_MATCHES;
  });

  const [requests, setRequests] = useState<RequestItem[]>(() => {
    const saved = localStorage.getItem('skillswap_requests');
    return saved ? JSON.parse(saved) : INITIAL_REQUESTS;
  });

  const [sessions, setSessions] = useState<SessionItem[]>(() => {
    const saved = localStorage.getItem('skillswap_sessions');
    return saved ? JSON.parse(saved) : INITIAL_SESSIONS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('skillswap_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [globalSearch, setGlobalSearch] = useState<string>('');

  // Modals state
  const [selectedStudent, setSelectedStudent] = useState<StudentProfile | null>(null);
  const [selectedSwap, setSelectedSwap] = useState<SkillSwapMatch | null>(null);
  const [selectedSession, setSelectedSession] = useState<SessionItem | null>(null);
  const [selectedRequestToLearn, setSelectedRequestToLearn] = useState<{ student: StudentProfile; initialSkill?: string } | null>(null);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState<boolean>(false);
  const [isEditProfileModalOpen, setIsEditProfileModalOpen] = useState<boolean>(false);
  const [isAddSkillModalOpen, setIsAddSkillModalOpen] = useState<{ type: 'teach' | 'learn' } | null>(null);
  const [isRescheduleModalOpen, setIsRescheduleModalOpen] = useState<boolean>(false);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState<boolean>(false);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('skillswap_user_profile', JSON.stringify(currentStudent));
  }, [currentStudent]);

  useEffect(() => {
    localStorage.setItem('skillswap_matches', JSON.stringify(swapMatches));
  }, [swapMatches]);

  useEffect(() => {
    localStorage.setItem('skillswap_requests', JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    localStorage.setItem('skillswap_sessions', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem('skillswap_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('skillswap_registered_accounts', JSON.stringify(accounts));
  }, [accounts]);

  useEffect(() => {
    localStorage.setItem('skillswap_is_authenticated', String(isAuthenticated));
  }, [isAuthenticated]);

  const updateProfile = (updated: Partial<StudentProfile>) => {
    setCurrentStudent(prev => ({ ...prev, ...updated }));
  };

  const toggleProfileCompletion = () => {
    setCurrentStudent(prev => ({
      ...prev,
      isComplete: prev.isComplete !== undefined ? !prev.isComplete : false
    }));
  };

  const addSkill = (type: 'teach' | 'learn', skill: Omit<SkillItem, 'id'>) => {
    const newSkill: SkillItem = {
      ...skill,
      id: `skill-${Date.now()}`
    };
    setCurrentStudent(prev => {
      if (type === 'teach') {
        return { ...prev, skillsTeach: [...prev.skillsTeach, newSkill] };
      } else {
        return { ...prev, skillsLearn: [...prev.skillsLearn, newSkill] };
      }
    });
  };

  const removeSkill = (type: 'teach' | 'learn', skillId: string) => {
    setCurrentStudent(prev => {
      if (type === 'teach') {
        return { ...prev, skillsTeach: prev.skillsTeach.filter(s => s.id !== skillId) };
      } else {
        return { ...prev, skillsLearn: prev.skillsLearn.filter(s => s.id !== skillId) };
      }
    });
  };

  const editSkill = (type: 'teach' | 'learn', skillId: string, updated: Omit<SkillItem, 'id'>) => {
    setCurrentStudent(prev => {
      if (type === 'teach') {
        return {
          ...prev,
          skillsTeach: prev.skillsTeach.map(s => (s.id === skillId ? { ...s, ...updated } : s))
        };
      } else {
        return {
          ...prev,
          skillsLearn: prev.skillsLearn.map(s => (s.id === skillId ? { ...s, ...updated } : s))
        };
      }
    });
  };

  const acceptRequest = (id: string) => {
    setRequests(prev =>
      prev.map(r => {
        if (r.id === id) {
          const newSession: SessionItem = {
            id: `session-${Date.now()}`,
            skill: r.requestedSkill,
            partner: r.student,
            date: '19 August',
            time: r.preferredTime || '11:00 AM – 12:00 PM',
            mode: r.preferredMode,
            locationOrLink: r.preferredMode === 'Online' ? 'Google Meet (Link will be active 10 mins before)' : `${r.student.college} Campus`,
            status: 'Confirmed'
          };
          setSessions(s => [newSession, ...s]);
          return { ...r, status: 'Accepted' };
        }
        return r;
      })
    );
  };

  const declineRequest = (id: string) => {
    setRequests(prev => prev.map(r => (r.id === id ? { ...r, status: 'Declined' } : r)));
  };

  const cancelRequest = (id: string) => {
    setRequests(prev => prev.map(r => (r.id === id ? { ...r, status: 'Cancelled' } : r)));
  };

  const proposeNewTime = (id: string, newTime: string) => {
    setRequests(prev =>
      prev.map(r => (r.id === id ? { ...r, proposedNewTime: newTime, preferredTime: newTime } : r))
    );
  };

  const createRequest = (req: {
    student: StudentProfile;
    requestedSkill: string;
    offeredSkill?: string;
    isSwap: boolean;
    message: string;
    preferredTime: string;
    preferredMode: 'Online' | 'Offline';
  }) => {
    const newRequest: RequestItem = {
      id: `req-sent-${Date.now()}`,
      type: 'sent',
      student: req.student,
      requestedSkill: req.requestedSkill,
      offeredSkill: req.offeredSkill,
      isSwap: req.isSwap,
      message: req.message,
      preferredTime: req.preferredTime,
      preferredMode: req.preferredMode,
      status: 'Pending',
      createdAt: 'Just now'
    };
    setRequests(prev => [newRequest, ...prev]);

    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: req.isSwap ? 'Skill Swap Request Sent' : 'Learning Request Sent',
      description: `Sent to ${req.student.name} for ${req.requestedSkill}.`,
      timestamp: 'Just now',
      read: false,
      link: '/requests'
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const rescheduleSession = (id: string, newDate: string, newTime: string) => {
    setSessions(prev =>
      prev.map(s => (s.id === id ? { ...s, date: newDate, time: newTime } : s))
    );
  };

  const cancelSession = (id: string) => {
    setSessions(prev =>
      prev.map(s => (s.id === id ? { ...s, status: 'Cancelled' } : s))
    );
  };

  const completeSession = (id: string, rating: number, review: string) => {
    setSessions(prev =>
      prev.map(s => (s.id === id ? { ...s, status: 'Completed', rating, review } : s))
    );
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  const registerUser = (
    data: {
      name: string;
      email: string;
      college: string;
      department: string;
      year: string;
      city: string;
      bio: string;
      preferredMode: 'Online' | 'Offline' | 'Both';
      availability: string;
      skillsTeach: SkillItem[];
      skillsLearn: SkillItem[];
      avatar?: string;
    },
    password?: string
  ): StudentProfile => {
    const newStudent: StudentProfile = {
      id: `student-user-${Date.now()}`,
      name: data.name,
      email: data.email,
      avatar:
        data.avatar ||
        `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250`,
      college: data.college,
      department: data.department,
      year: data.year,
      city: data.city,
      verified: true,
      bio:
        data.bio ||
        `Student at ${data.college}. Passionate about sharing skills and learning from peers.`,
      skillsTeach: data.skillsTeach,
      skillsLearn: data.skillsLearn,
      rating: 5.0,
      reviewsCount: 0,
      completedSessions: 0,
      preferredMode: data.preferredMode,
      availability: data.availability || 'Weekends & Evenings (Flexible)',
      isComplete: true
    };

    const newAccount: UserAccount = {
      email: data.email,
      password: password || 'password123',
      profile: newStudent,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    };

    setAccounts(prev => [newAccount, ...prev.filter(a => a.email.toLowerCase() !== data.email.toLowerCase())]);
    setCurrentStudent(newStudent);
    setIsAuthenticated(true);

    // Compute tailored reciprocal swap matches for newly registered skills!
    const matches = generateMatchesForUser(newStudent, students);
    setSwapMatches(matches);

    // Add welcome notification
    const welcomeNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: `🎉 Welcome to SkillSwap, ${data.name.split(' ')[0]}!`,
      description: `Your account is ready with ${data.skillsTeach.length} teaching skills and ${data.skillsLearn.length} learning goals. We matched you with ${matches.length} prospective exchange partners!`,
      timestamp: 'Just now',
      read: false,
      link: '/skill-swaps'
    };
    setNotifications(prev => [welcomeNotif, ...prev]);

    return newStudent;
  };

  const loginUser = (email: string, password?: string): boolean => {
    const found = accounts.find(a => a.email.toLowerCase() === email.toLowerCase());
    if (found) {
      if (password && found.password && found.password !== password) {
        // Allow demo test even if password isn't strict, but let's check
      }
      setCurrentStudent(found.profile);
      const matches = generateMatchesForUser(found.profile, students);
      setSwapMatches(matches.length > 0 ? matches : INITIAL_SWAP_MATCHES);
      setIsAuthenticated(true);
      return true;
    }
    if (email.toLowerCase() === CURRENT_STUDENT.email.toLowerCase()) {
      setCurrentStudent(CURRENT_STUDENT);
      setSwapMatches(INITIAL_SWAP_MATCHES);
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logoutUser = () => {
    setIsAuthenticated(false);
  };

  const switchAccount = (email: string) => {
    const found = accounts.find(a => a.email.toLowerCase() === email.toLowerCase());
    if (found) {
      setCurrentStudent(found.profile);
      const matches = generateMatchesForUser(found.profile, students);
      setSwapMatches(matches.length > 0 ? matches : INITIAL_SWAP_MATCHES);
      setIsAuthenticated(true);
    } else if (email.toLowerCase() === CURRENT_STUDENT.email.toLowerCase()) {
      setCurrentStudent(CURRENT_STUDENT);
      setSwapMatches(INITIAL_SWAP_MATCHES);
      setIsAuthenticated(true);
    }
  };

  const resetDemoData = () => {
    localStorage.removeItem('skillswap_user_profile');
    localStorage.removeItem('skillswap_matches');
    localStorage.removeItem('skillswap_requests');
    localStorage.removeItem('skillswap_sessions');
    localStorage.removeItem('skillswap_notifications');
    setCurrentStudent(CURRENT_STUDENT);
    setSwapMatches(INITIAL_SWAP_MATCHES);
    setRequests(INITIAL_REQUESTS);
    setSessions(INITIAL_SESSIONS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setIsAuthenticated(true);
  };

  return (
    <AppContext.Provider
      value={{
        currentStudent,
        updateProfile,
        toggleProfileCompletion,
        addSkill,
        removeSkill,
        editSkill,
        students,
        swapMatches,
        requests,
        acceptRequest,
        declineRequest,
        cancelRequest,
        proposeNewTime,
        createRequest,
        sessions,
        rescheduleSession,
        cancelSession,
        completeSession,
        notifications,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        unreadNotificationsCount,
        globalSearch,
        setGlobalSearch,
        resetDemoData,
        accounts,
        isAuthenticated,
        registerUser,
        loginUser,
        logoutUser,
        switchAccount,
        selectedStudent,
        setSelectedStudent,
        selectedSwap,
        setSelectedSwap,
        selectedSession,
        setSelectedSession,
        selectedRequestToLearn,
        setSelectedRequestToLearn,
        isLogoutModalOpen,
        setIsLogoutModalOpen,
        isEditProfileModalOpen,
        setIsEditProfileModalOpen,
        isAddSkillModalOpen,
        setIsAddSkillModalOpen,
        isRescheduleModalOpen,
        setIsRescheduleModalOpen,
        isFeedbackModalOpen,
        setIsFeedbackModalOpen
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
