import React, { useState } from 'react';
import { Calendar, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SessionCard } from '../components/cards/SessionCard';
import type { SessionStatus, SessionItem } from '../types';

export const Sessions: React.FC = () => {
  const { sessions } = useApp();
  const [activeFilter, setActiveFilter] = useState<SessionStatus>('Confirmed');

  const upcomingSessions = sessions.filter((s: SessionItem) => s.status === 'Confirmed');
  const completedSessions = sessions.filter((s: SessionItem) => s.status === 'Completed');
  const cancelledSessions = sessions.filter((s: SessionItem) => s.status === 'Cancelled');

  const currentList =
    activeFilter === 'Confirmed'
      ? upcomingSessions
      : activeFilter === 'Completed'
      ? completedSessions
      : cancelledSessions;

  return (
    <div className="space-y-6 pb-12">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--color-primary-text)' }}>
          My Learning Sessions
        </h1>
        <p className="text-sm mt-1" style={{ color: 'var(--color-secondary-text)' }}>
          Track and manage your upcoming peer sessions, completed milestones, and feedback.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-3 border-b" style={{ borderColor: 'var(--color-border)' }}>
        <button
          onClick={() => setActiveFilter('Confirmed')}
          className={`flex items-center gap-2 pb-3 px-1 border-b-2 text-sm font-semibold transition-colors ${
            activeFilter === 'Confirmed'
              ? 'border-teal-600 text-teal-600 dark:text-teal-400'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>Upcoming</span>
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-medium ${
              activeFilter === 'Confirmed'
                ? 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            {upcomingSessions.length}
          </span>
        </button>

        <button
          onClick={() => setActiveFilter('Completed')}
          className={`flex items-center gap-2 pb-3 px-1 border-b-2 text-sm font-semibold transition-colors ${
            activeFilter === 'Completed'
              ? 'border-teal-600 text-teal-600 dark:text-teal-400'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Completed</span>
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-medium ${
              activeFilter === 'Completed'
                ? 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            {completedSessions.length}
          </span>
        </button>

        <button
          onClick={() => setActiveFilter('Cancelled')}
          className={`flex items-center gap-2 pb-3 px-1 border-b-2 text-sm font-semibold transition-colors ${
            activeFilter === 'Cancelled'
              ? 'border-teal-600 text-teal-600 dark:text-teal-400'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <XCircle className="w-4 h-4" />
          <span>Cancelled</span>
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-medium ${
              activeFilter === 'Cancelled'
                ? 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            {cancelledSessions.length}
          </span>
        </button>
      </div>

      {/* List-based Sessions */}
      {currentList.length > 0 ? (
        <div className="space-y-4">
          {currentList.map((session: SessionItem) => (
            <SessionCard key={session.id} session={session} variant="full" />
          ))}
        </div>
      ) : (
        <div
          className="rounded-xl border p-12 text-center"
          style={{
            backgroundColor: 'var(--color-card-bg)',
            borderColor: 'var(--color-border)'
          }}
        >
          <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="font-bold text-base text-slate-700 dark:text-slate-200">
            No {activeFilter.toLowerCase()} sessions
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            {activeFilter === 'Confirmed'
              ? 'You do not have any sessions scheduled right now. Browse skills to send a request!'
              : `There are currently no ${activeFilter.toLowerCase()} sessions recorded.`}
          </p>
        </div>
      )}
    </div>
  );
};
