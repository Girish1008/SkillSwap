import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Bell,
  ChevronDown,
  Menu,
  CheckCircle,
  AlertCircle,
  User,
  Settings,
  LogOut,
  UserPlus
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu }) => {
  const navigate = useNavigate();
  const {
    currentStudent,
    notifications,
    unreadNotificationsCount,
    markAllNotificationsAsRead,
    markNotificationAsRead,
    globalSearch,
    setGlobalSearch,
    setIsLogoutModalOpen,
    toggleProfileCompletion,
    accounts,
    switchAccount
  } = useApp();

  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (globalSearch.trim()) {
      navigate(`/discover?q=${encodeURIComponent(globalSearch.trim())}`);
    }
  };

  return (
    <header
      className="sticky top-0 z-20 h-16 w-full flex items-center justify-between px-4 sm:px-6 lg:px-8 border-b transition-colors"
      style={{
        backgroundColor: 'var(--color-sidebar-bg)',
        borderColor: 'var(--color-border)',
        color: 'var(--color-primary-text)'
      }}
    >
      {/* Left: Mobile menu toggle & Global search */}
      <div className="flex items-center gap-3 flex-1 max-w-xl">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <form onSubmit={handleSearchSubmit} className="relative w-full max-w-md">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4"
            style={{ color: 'var(--color-muted-text)' }}
          />
          <input
            type="text"
            value={globalSearch}
            onChange={e => setGlobalSearch(e.target.value)}
            placeholder="Search for skills, people, or colleges..."
            className="w-full pl-10 pr-4 py-2 rounded-lg text-sm transition-all outline-none border focus:ring-1"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-primary-text)'
            }}
          />
        </form>
      </div>

      {/* Right: Notifications & Student Profile */}
      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
        {/* Notification Bell */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setNotificationsOpen(prev => !prev)}
            className="relative p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5 stroke-[1.8]" />
            {/* Red dot when unread notifications exist */}
            {unreadNotificationsCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white dark:ring-slate-900" />
            )}
          </button>

          {/* Notifications Dropdown Panel */}
          {notificationsOpen && (
            <div
              className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl shadow-lg border p-3 z-50 animate-in fade-in zoom-in-95 duration-100"
              style={{
                backgroundColor: 'var(--color-card-bg)',
                borderColor: 'var(--color-border)'
              }}
            >
              <div className="flex items-center justify-between pb-2 mb-2 border-b" style={{ borderColor: 'var(--color-border-subtle)' }}>
                <span className="font-semibold text-sm">Notifications</span>
                {unreadNotificationsCount > 0 && (
                  <button
                    onClick={markAllNotificationsAsRead}
                    className="text-xs font-medium text-teal-600 dark:text-teal-400 hover:underline"
                  >
                    Mark all as read
                  </button>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto space-y-2">
                {notifications.length === 0 ? (
                  <div className="text-center py-6 text-sm text-slate-500">
                    No notifications
                  </div>
                ) : (
                  notifications.map(notif => (
                    <div
                      key={notif.id}
                      onClick={() => {
                        markNotificationAsRead(notif.id);
                        if (notif.link) {
                          navigate(notif.link);
                          setNotificationsOpen(false);
                        }
                      }}
                      className={`p-2.5 rounded-lg text-xs cursor-pointer transition-colors ${
                        !notif.read
                          ? 'bg-teal-50/60 dark:bg-teal-950/30'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {notif.title}
                        </span>
                        {!notif.read && (
                          <span className="w-2 h-2 rounded-full bg-teal-500 shrink-0 mt-1" />
                        )}
                      </div>
                      <p className="mt-1 text-slate-600 dark:text-slate-300 leading-relaxed">
                        {notif.description}
                      </p>
                      <span className="mt-1.5 block text-[10px] text-slate-400">
                        {notif.timestamp}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Quick Register Button */}
        <button
          type="button"
          onClick={() => navigate('/register')}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 hover:bg-teal-100 dark:hover:bg-teal-900/40 transition-colors"
        >
          <UserPlus className="w-3.5 h-3.5" />
          <span>Register Skill</span>
        </button>

        {/* Student Avatar, Name, Chevron */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => setProfileDropdownOpen(prev => !prev)}
            className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors text-left"
            aria-label="User profile menu"
          >
            <div className="relative">
              <img
                src={currentStudent.avatar}
                alt={currentStudent.name}
                className="w-8 h-8 rounded-full object-cover border"
                style={{ borderColor: 'var(--color-border)' }}
              />
              {/* Red dot ONLY when student profile is incomplete */}
              {currentStudent.isComplete === false && (
                <span
                  title="Profile is incomplete"
                  className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white dark:ring-slate-900"
                />
              )}
            </div>

            <div className="hidden sm:block text-left">
              <span className="text-sm font-semibold tracking-tight block leading-tight">
                {currentStudent.name}
              </span>
            </div>

            <ChevronDown className="w-4 h-4 text-slate-500 dark:text-slate-400 stroke-[2]" />
          </button>

          {/* Quick Profile Dropdown Menu */}
          {profileDropdownOpen && (
            <div
              className="absolute right-0 mt-2 w-64 rounded-xl shadow-lg border p-1.5 z-50 animate-in fade-in zoom-in-95 duration-100 text-sm"
              style={{
                backgroundColor: 'var(--color-card-bg)',
                borderColor: 'var(--color-border)'
              }}
            >
              <div className="px-3 py-2 border-b mb-1" style={{ borderColor: 'var(--color-border-subtle)' }}>
                <p className="font-semibold text-slate-900 dark:text-slate-100">{currentStudent.name}</p>
                <p className="text-xs text-slate-500 truncate">{currentStudent.email}</p>
                <div className="mt-1.5 flex items-center gap-1.5 text-[11px]">
                  {currentStudent.isComplete ? (
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                      <CheckCircle className="w-3.5 h-3.5" /> Profile Complete
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-rose-500 font-medium">
                      <AlertCircle className="w-3.5 h-3.5" /> Profile Incomplete
                    </span>
                  )}
                </div>
              </div>

              <button
                onClick={() => {
                  navigate('/profile');
                  setProfileDropdownOpen(false);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <User className="w-4 h-4" />
                <span>My Profile</span>
              </button>

              <button
                onClick={() => {
                  navigate('/register');
                  setProfileDropdownOpen(false);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-teal-600 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-950/30 transition-colors font-medium"
              >
                <UserPlus className="w-4 h-4" />
                <span>Register New Account</span>
              </button>

              {/* Account Switcher if multiple registered */}
              {accounts.length > 1 && (
                <div className="my-1 border-t pt-1" style={{ borderColor: 'var(--color-border-subtle)' }}>
                  <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Switch Profile
                  </div>
                  {accounts.map(acc => {
                    const isCurrent = acc.email.toLowerCase() === currentStudent.email.toLowerCase();
                    return (
                      <button
                        key={acc.email}
                        onClick={() => {
                          switchAccount(acc.email);
                          setProfileDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs transition-colors ${
                          isCurrent
                            ? 'bg-teal-50 dark:bg-teal-950/40 font-semibold text-teal-700 dark:text-teal-300'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <img
                            src={acc.profile.avatar}
                            alt={acc.profile.name}
                            className="w-5 h-5 rounded-full object-cover shrink-0"
                          />
                          <span className="truncate">{acc.profile.name}</span>
                        </div>
                        {isCurrent && <CheckCircle className="w-3.5 h-3.5 text-teal-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}

              <button
                onClick={() => {
                  toggleProfileCompletion();
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Toggle incomplete status to test red dot requirement"
              >
                <span>Toggle Complete/Incomplete</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700">
                  {currentStudent.isComplete ? 'Done' : 'Alert'}
                </span>
              </button>

              <button
                onClick={() => {
                  navigate('/settings');
                  setProfileDropdownOpen(false);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Settings className="w-4 h-4" />
                <span>Settings</span>
              </button>

              <div className="my-1 border-t" style={{ borderColor: 'var(--color-border-subtle)' }} />

              <button
                onClick={() => {
                  setProfileDropdownOpen(false);
                  setIsLogoutModalOpen(true);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout / Switch</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
