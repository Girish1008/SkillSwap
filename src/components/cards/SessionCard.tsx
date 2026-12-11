import React from 'react';
import {
  Calendar,
  Clock,
  Video,
  MapPin,
  Star
} from 'lucide-react';
import type { SessionItem } from '../../types';
import { useApp } from '../../context/AppContext';

interface SessionCardProps {
  session: SessionItem;
  variant?: 'compact' | 'full';
}

export const SessionCard: React.FC<SessionCardProps> = ({ session, variant = 'compact' }) => {
  const {
    setSelectedSession,
    setIsRescheduleModalOpen,
    setIsFeedbackModalOpen,
    cancelSession,
    setSelectedStudent
  } = useApp();

  const isConfirmed = session.status === 'Confirmed';
  const isCompleted = session.status === 'Completed';
  const isCancelled = session.status === 'Cancelled';

  return (
    <div
      className="rounded-xl border p-4 sm:p-5 transition-all duration-200"
      style={{
        backgroundColor: 'var(--color-card-bg)',
        borderColor: 'var(--color-border)'
      }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Left Side: Partner Info & Skill */}
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          <button
            type="button"
            onClick={() => setSelectedStudent(session.partner)}
            className="shrink-0 relative group"
            title="Click to view partner profile"
          >
            <img
              src={session.partner.avatar}
              alt={session.partner.name}
              className="w-11 h-11 rounded-full object-cover border"
              style={{ borderColor: 'var(--color-border)' }}
            />
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-semibold px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--color-surface)', color: 'var(--color-secondary-text)' }}>
                Skill
              </span>
              <h4 className="font-semibold text-sm sm:text-base leading-tight" style={{ color: 'var(--color-primary-text)' }}>
                {session.skill}
              </h4>
            </div>

            <p className="text-xs mt-1" style={{ color: 'var(--color-secondary-text)' }}>
              Partner:{' '}
              <button
                type="button"
                onClick={() => setSelectedStudent(session.partner)}
                className="font-medium hover:underline text-teal-600 dark:text-teal-400"
              >
                {session.partner.name}
              </button>
              <span className="text-slate-400"> ({session.partner.college})</span>
            </p>
          </div>
        </div>

        {/* Center/Details: Date, Time, Mode */}
        <div className="flex items-center gap-4 sm:gap-6 flex-wrap text-xs" style={{ color: 'var(--color-secondary-text)' }}>
          <div className="flex items-center gap-1.5 font-medium">
            <Calendar className="w-4 h-4 text-slate-400" />
            <span>{session.date}</span>
          </div>

          <div className="flex items-center gap-1.5 font-medium">
            <Clock className="w-4 h-4 text-slate-400" />
            <span>{session.time}</span>
          </div>

          <div className="flex items-center gap-1.5 font-medium">
            {session.mode === 'Online' ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 dark:text-emerald-300">
                <Video className="w-3.5 h-3.5" /> Online
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-slate-700 bg-slate-100 dark:bg-slate-800 dark:text-slate-300">
                <MapPin className="w-3.5 h-3.5" /> Offline
              </span>
            )}
          </div>

          {/* Status Badge */}
          <div className="shrink-0">
            {isConfirmed && (
              <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-100/70 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60">
                Confirmed
              </span>
            )}
            {isCompleted && (
              <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-100/70 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800/60">
                Completed
              </span>
            )}
            {isCancelled && (
              <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-rose-100/70 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-200 dark:border-rose-800/60">
                Cancelled
              </span>
            )}
          </div>
        </div>

        {/* Action Controls for Full Page Variant or Confirmed Card */}
        {variant === 'full' && (
          <div className="flex items-center gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 shrink-0" style={{ borderColor: 'var(--color-border-subtle)' }}>
            {isConfirmed && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSession(session);
                    setIsFeedbackModalOpen(true);
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: 'var(--color-teal)' }}
                >
                  Mark Completed
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSession(session);
                    setIsRescheduleModalOpen(true);
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium border text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  style={{ borderColor: 'var(--color-border)' }}
                >
                  Reschedule
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('Are you sure you want to cancel this scheduled session?')) {
                      cancelSession(session.id);
                    }
                  }}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20"
                >
                  Cancel
                </button>
              </>
            )}

            {isCompleted && session.rating && (
              <div className="flex items-center gap-1 text-xs text-amber-500 font-medium">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>Rated {session.rating}/5</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Extra details on full variant */}
      {variant === 'full' && (
        <div className="mt-3 pt-3 border-t text-xs flex flex-col sm:flex-row justify-between gap-2" style={{ borderColor: 'var(--color-border-subtle)', color: 'var(--color-secondary-text)' }}>
          <div className="flex items-center gap-1.5">
            <span className="font-medium text-slate-500">Location/Link:</span>
            <span className="font-mono text-[11px] text-teal-700 dark:text-teal-400">{session.locationOrLink}</span>
          </div>
          {session.review && (
            <p className="italic text-slate-600 dark:text-slate-300">
              "{session.review}"
            </p>
          )}
        </div>
      )}
    </div>
  );
};
