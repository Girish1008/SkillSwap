import React, { useState } from 'react';
import {
  Clock,
  Video,
  MapPin,
  ArrowLeftRight,
  Check,
  Clock4
} from 'lucide-react';
import type { RequestItem } from '../../types';
import { useApp } from '../../context/AppContext';

interface RequestCardProps {
  request: RequestItem;
}

export const RequestCard: React.FC<RequestCardProps> = ({ request }) => {
  const {
    acceptRequest,
    declineRequest,
    cancelRequest,
    proposeNewTime,
    setSelectedStudent
  } = useApp();

  const [isProposingTime, setIsProposingTime] = useState(false);
  const [newTimeInput, setNewTimeInput] = useState('');

  const handleProposeTime = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTimeInput.trim()) {
      proposeNewTime(request.id, newTimeInput.trim());
      setIsProposingTime(false);
      setNewTimeInput('');
    }
  };

  const getStatusBadge = () => {
    switch (request.status) {
      case 'Pending':
        return (
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-100/70 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
            Pending
          </span>
        );
      case 'Accepted':
        return (
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-100/70 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            Accepted
          </span>
        );
      case 'Declined':
        return (
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-rose-100/70 text-rose-800 dark:bg-rose-950/50 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
            Declined
          </span>
        );
      case 'Cancelled':
        return (
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
            Cancelled
          </span>
        );
      case 'Scheduled':
        return (
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-teal-100/70 text-teal-800 dark:bg-teal-950/50 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
            Scheduled
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 text-slate-800">
            {request.status}
          </span>
        );
    }
  };

  return (
    <div
      className="rounded-xl border p-5 transition-all duration-200"
      style={{
        backgroundColor: 'var(--color-card-bg)',
        borderColor: 'var(--color-border)'
      }}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        {/* Left: Student info */}
        <div className="flex items-start gap-3.5">
          <button
            type="button"
            onClick={() => setSelectedStudent(request.student)}
            className="shrink-0"
          >
            <img
              src={request.student.avatar}
              alt={request.student.name}
              className="w-12 h-12 rounded-full object-cover border"
              style={{ borderColor: 'var(--color-border)' }}
            />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedStudent(request.student)}
                className="font-semibold text-base hover:underline text-left"
                style={{ color: 'var(--color-primary-text)' }}
              >
                {request.student.name}
              </button>
              {request.isSwap && (
                <span className="text-[11px] px-2 py-0.5 rounded font-medium bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300 border border-teal-200 dark:border-teal-800/40 flex items-center gap-1">
                  <ArrowLeftRight className="w-3 h-3" /> Swap Proposal
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500">{request.student.college} • {request.student.city}</p>
            <p className="text-[11px] text-slate-400 mt-0.5">Sent {request.createdAt}</p>
          </div>
        </div>

        {/* Right: Status badge */}
        <div className="shrink-0 self-start">
          {getStatusBadge()}
        </div>
      </div>

      {/* Middle: Skills exchange info */}
      <div
        className="my-3.5 p-3.5 rounded-lg border text-xs"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border-subtle)'
        }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <span className="text-[11px] uppercase font-medium text-slate-400 block mb-0.5">
              Requested Skill
            </span>
            <span className="font-semibold text-slate-900 dark:text-slate-100 text-sm">
              {request.requestedSkill}
            </span>
          </div>

          {request.isSwap && request.offeredSkill && (
            <div>
              <span className="text-[11px] uppercase font-medium text-slate-400 block mb-0.5">
                Offered in Return
              </span>
              <span className="font-semibold text-teal-600 dark:text-teal-400 text-sm">
                {request.offeredSkill}
              </span>
            </div>
          )}
        </div>

        {/* Message */}
        {request.message && (
          <div className="mt-3 pt-3 border-t text-slate-600 dark:text-slate-300 leading-relaxed italic" style={{ borderColor: 'var(--color-border)' }}>
            "{request.message}"
          </div>
        )}
      </div>

      {/* Preferences & Timing */}
      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mb-4">
        <div className="flex items-center gap-1.5 font-medium">
          <Clock className="w-3.5 h-3.5 text-slate-400" />
          <span>Preferred Time: {request.preferredTime}</span>
        </div>
        <div className="flex items-center gap-1.5 font-medium">
          {request.preferredMode === 'Online' ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 dark:text-emerald-300">
              <Video className="w-3.5 h-3.5" /> Online
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-slate-700 bg-slate-100 dark:bg-slate-800 dark:text-slate-300">
              <MapPin className="w-3.5 h-3.5" /> Offline
            </span>
          )}
        </div>
      </div>

      {/* Propose Another Time input form */}
      {isProposingTime && (
        <form onSubmit={handleProposeTime} className="mb-4 p-3 rounded-lg border bg-slate-50 dark:bg-slate-900/40" style={{ borderColor: 'var(--color-border)' }}>
          <label className="block text-xs font-medium mb-1 text-slate-700 dark:text-slate-300">
            Propose another date and time slot:
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newTimeInput}
              onChange={e => setNewTimeInput(e.target.value)}
              placeholder="e.g. Next Saturday, 2:00 PM – 3:00 PM"
              className="flex-1 px-3 py-1.5 text-xs rounded border outline-none"
              style={{
                backgroundColor: 'var(--color-card-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-primary-text)'
              }}
              required
            />
            <button
              type="submit"
              className="px-3 py-1.5 text-xs font-semibold rounded text-white bg-teal-600 hover:bg-teal-700"
            >
              Update
            </button>
            <button
              type="button"
              onClick={() => setIsProposingTime(false)}
              className="px-2.5 py-1.5 text-xs rounded border text-slate-600 dark:text-slate-300 hover:bg-slate-100"
              style={{ borderColor: 'var(--color-border)' }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Action Buttons */}
      <div className="flex items-center gap-2.5 pt-3 border-t flex-wrap" style={{ borderColor: 'var(--color-border-subtle)' }}>
        {request.type === 'received' && request.status === 'Pending' && (
          <>
            <button
              type="button"
              onClick={() => acceptRequest(request.id)}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-white flex items-center gap-1.5 transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--color-teal)' }}
            >
              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
              Accept Request
            </button>
            <button
              type="button"
              onClick={() => declineRequest(request.id)}
              className="px-3.5 py-2 rounded-lg text-xs font-medium border text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              style={{ borderColor: 'var(--color-border)' }}
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => setIsProposingTime(true)}
              className="px-3.5 py-2 rounded-lg text-xs font-medium border text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <Clock4 className="w-3.5 h-3.5" />
              Propose Another Time
            </button>
          </>
        )}

        {request.type === 'sent' && request.status === 'Pending' && (
          <button
            type="button"
            onClick={() => cancelRequest(request.id)}
            className="px-3.5 py-2 rounded-lg text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 border border-rose-200 dark:border-rose-900/40 transition-colors"
          >
            Cancel Request
          </button>
        )}

        <button
          type="button"
          onClick={() => setSelectedStudent(request.student)}
          className="ml-auto text-xs font-semibold text-teal-600 dark:text-teal-400 hover:underline"
        >
          View Full Profile →
        </button>
      </div>
    </div>
  );
};
