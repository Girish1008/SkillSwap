import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Moon,
  Sun,
  Bell,
  Shield,
  RotateCcw,
  Check,
  UserPlus,
  Users,
  CheckCircle
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useApp } from '../context/AppContext';

export const Settings: React.FC = () => {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const { resetDemoData, currentStudent, accounts, switchAccount } = useApp();

  // Notification toggles
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [sessionReminders, setSessionReminders] = useState(true);
  const [matchAlerts, setMatchAlerts] = useState(true);

  // Privacy toggles
  const [visibleToNearbyOnly, setVisibleToNearbyOnly] = useState(false);
  const [showEmailOnProfile, setShowEmailOnProfile] = useState(true);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSavePreferences = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--color-primary-text)' }}>
          Settings & Preferences
        </h1>
        <p className="text-sm mt-1" style={{ color: 'var(--color-secondary-text)' }}>
          Customize your appearance, notification preferences, and privacy controls.
        </p>
      </div>

      {savedSuccess && (
        <div className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 stroke-[2.5]" />
          <span>Preferences updated successfully!</span>
        </div>
      )}

      {/* 1. Theme Preference */}
      <div
        className="rounded-xl border p-5 transition-colors space-y-4"
        style={{
          backgroundColor: 'var(--color-card-bg)',
          borderColor: 'var(--color-border)'
        }}
      >
        <div className="flex items-center gap-2">
          <Sun className="w-5 h-5 text-amber-500" />
          <h3 className="font-semibold text-base" style={{ color: 'var(--color-primary-text)' }}>
            Theme Preference
          </h3>
        </div>
        <p className="text-xs text-slate-500">
          Choose whether to browse SkillSwap in crisp Light Mode or eye-friendly Dark Mode.
        </p>

        <div className="grid grid-cols-2 gap-4 pt-1 max-w-md">
          {/* Light Theme Card */}
          <button
            type="button"
            onClick={() => setTheme('light')}
            className={`p-4 rounded-xl border text-left transition-all ${
              theme === 'light'
                ? 'border-teal-500 ring-2 ring-teal-500/20 bg-teal-50/40 dark:bg-teal-950/20'
                : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
            }`}
            style={{ borderColor: theme === 'light' ? 'var(--color-teal)' : 'var(--color-border)' }}
          >
            <div className="flex items-center justify-between mb-2">
              <Sun className="w-5 h-5 text-amber-500" />
              {theme === 'light' && <Check className="w-4 h-4 text-teal-600" />}
            </div>
            <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">Light Mode</div>
            <p className="text-[11px] text-slate-500 mt-0.5">High contrast daytime workspace</p>
          </button>

          {/* Dark Theme Card */}
          <button
            type="button"
            onClick={() => setTheme('dark')}
            className={`p-4 rounded-xl border text-left transition-all ${
              theme === 'dark'
                ? 'border-teal-500 ring-2 ring-teal-500/20 bg-teal-50/40 dark:bg-teal-950/20'
                : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
            }`}
            style={{ borderColor: theme === 'dark' ? 'var(--color-teal)' : 'var(--color-border)' }}
          >
            <div className="flex items-center justify-between mb-2">
              <Moon className="w-5 h-5 text-slate-600 dark:text-slate-300" />
              {theme === 'dark' && <Check className="w-4 h-4 text-teal-400" />}
            </div>
            <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">Dark Mode</div>
            <p className="text-[11px] text-slate-500 mt-0.5">Sleek, low-light evening workspace</p>
          </button>
        </div>
      </div>

      {/* 2. Notification Preferences */}
      <form onSubmit={handleSavePreferences} className="space-y-6">
        <div
          className="rounded-xl border p-5 transition-colors space-y-4"
          style={{
            backgroundColor: 'var(--color-card-bg)',
            borderColor: 'var(--color-border)'
          }}
        >
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            <h3 className="font-semibold text-base" style={{ color: 'var(--color-primary-text)' }}>
              Notification Preferences
            </h3>
          </div>

          <div className="space-y-3 pt-1 text-xs">
            <label className="flex items-center justify-between p-3 rounded-lg border cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40" style={{ borderColor: 'var(--color-border-subtle)' }}>
              <div>
                <span className="font-semibold text-slate-800 dark:text-slate-200 block">
                  Email Notifications for Swap Proposals
                </span>
                <span className="text-[11px] text-slate-500">
                  Receive an email alert when another student proposes a skill swap.
                </span>
              </div>
              <input
                type="checkbox"
                checked={emailNotifs}
                onChange={e => setEmailNotifs(e.target.checked)}
                className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-lg border cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40" style={{ borderColor: 'var(--color-border-subtle)' }}>
              <div>
                <span className="font-semibold text-slate-800 dark:text-slate-200 block">
                  Session Reminders
                </span>
                <span className="text-[11px] text-slate-500">
                  Get an alert 1 hour before scheduled peer learning sessions.
                </span>
              </div>
              <input
                type="checkbox"
                checked={sessionReminders}
                onChange={e => setSessionReminders(e.target.checked)}
                className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-lg border cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40" style={{ borderColor: 'var(--color-border-subtle)' }}>
              <div>
                <span className="font-semibold text-slate-800 dark:text-slate-200 block">
                  New Reciprocal Match Alerts
                </span>
                <span className="text-[11px] text-slate-500">
                  Notify me when a new peer from my college or city registers a complementary skill.
                </span>
              </div>
              <input
                type="checkbox"
                checked={matchAlerts}
                onChange={e => setMatchAlerts(e.target.checked)}
                className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
              />
            </label>
          </div>
        </div>

        {/* 3. Privacy and Visibility Settings */}
        <div
          className="rounded-xl border p-5 transition-colors space-y-4"
          style={{
            backgroundColor: 'var(--color-card-bg)',
            borderColor: 'var(--color-border)'
          }}
        >
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            <h3 className="font-semibold text-base" style={{ color: 'var(--color-primary-text)' }}>
              Privacy and Visibility
            </h3>
          </div>

          <div className="space-y-3 pt-1 text-xs">
            <label className="flex items-center justify-between p-3 rounded-lg border cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40" style={{ borderColor: 'var(--color-border-subtle)' }}>
              <div>
                <span className="font-semibold text-slate-800 dark:text-slate-200 block">
                  Limit Visibility to Nearby Tamil Nadu Colleges
                </span>
                <span className="text-[11px] text-slate-500">
                  Only show my profile in search results to students in Chennai & nearby districts.
                </span>
              </div>
              <input
                type="checkbox"
                checked={visibleToNearbyOnly}
                onChange={e => setVisibleToNearbyOnly(e.target.checked)}
                className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-lg border cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40" style={{ borderColor: 'var(--color-border-subtle)' }}>
              <div>
                <span className="font-semibold text-slate-800 dark:text-slate-200 block">
                  Display Verified College Email
                </span>
                <span className="text-[11px] text-slate-500">
                  Display verified college address on profile for confirmed swap partners.
                </span>
              </div>
              <input
                type="checkbox"
                checked={showEmailOnProfile}
                onChange={e => setShowEmailOnProfile(e.target.checked)}
                className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
              />
            </label>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="px-5 py-2 rounded-lg text-xs font-semibold text-white transition-opacity hover:opacity-90 shadow-xs"
              style={{ backgroundColor: 'var(--color-teal)' }}
            >
              Save Preferences
            </button>
          </div>
        </div>
      </form>

      {/* 4. Student Accounts & Profiles */}
      <div
        className="rounded-xl border p-5 transition-colors space-y-4"
        style={{
          backgroundColor: 'var(--color-card-bg)',
          borderColor: 'var(--color-border)'
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            <h3 className="font-semibold text-base" style={{ color: 'var(--color-primary-text)' }}>
              Student Accounts
            </h3>
          </div>
          <button
            type="button"
            onClick={() => navigate('/register')}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 flex items-center gap-1.5 transition-colors shadow-2xs"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Register New Student</span>
          </button>
        </div>

        <p className="text-xs text-slate-500">
          Switch between your registered student profiles or create a new student account to test different skill swap matches.
        </p>

        <div className="space-y-2 pt-1">
          {accounts.map(acc => {
            const isCurrent = acc.email.toLowerCase() === currentStudent.email.toLowerCase();
            return (
              <div
                key={acc.email}
                className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-colors ${
                  isCurrent
                    ? 'border-teal-500/80 bg-teal-50/30 dark:bg-teal-950/20'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                }`}
                style={{ borderColor: isCurrent ? 'var(--color-teal)' : 'var(--color-border)' }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={acc.profile.avatar}
                    alt={acc.profile.name}
                    className="w-10 h-10 rounded-full object-cover border shrink-0"
                    style={{ borderColor: 'var(--color-border)' }}
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs truncate text-slate-900 dark:text-slate-100">
                        {acc.profile.name}
                      </span>
                      {isCurrent && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300">
                          Active Profile
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-slate-500 truncate block">
                      {acc.profile.college} • {acc.email}
                    </span>
                    <div className="flex items-center gap-1 mt-1 text-[10px] text-slate-400">
                      <span>Teaches: {acc.profile.skillsTeach.map(s => s.name).join(', ') || 'None'}</span>
                    </div>
                  </div>
                </div>

                {!isCurrent ? (
                  <button
                    type="button"
                    onClick={() => switchAccount(acc.email)}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-semibold border text-teal-600 dark:text-teal-400 border-teal-200 dark:border-teal-800 hover:bg-teal-50 dark:hover:bg-teal-950/40 transition-colors shrink-0"
                  >
                    Switch to Profile
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 shrink-0">
                    <CheckCircle className="w-4 h-4" />
                    <span>In Use</span>
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. Reset Demo Data */}
      <div
        className="rounded-xl border p-5 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        style={{
          backgroundColor: 'var(--color-card-bg)',
          borderColor: 'var(--color-border)'
        }}
      >
        <div>
          <h3 className="font-semibold text-sm text-slate-800 dark:text-slate-200">
            Reset Demo Prototype State
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Clear all saved demo sessions, requests, and skill edits and restore default mock data.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (window.confirm('Reset all demo changes back to default state?')) {
              resetDemoData();
              alert('Demo data has been reset to defaults.');
            }
          }}
          className="px-4 py-2 rounded-lg text-xs font-medium border border-rose-200 text-rose-600 hover:bg-rose-50 dark:border-rose-900 dark:hover:bg-rose-950/20 shrink-0 flex items-center gap-1.5 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Demo Data
        </button>
      </div>
    </div>
  );
};
