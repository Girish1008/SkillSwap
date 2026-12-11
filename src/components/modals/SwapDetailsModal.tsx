import React, { useState } from 'react';
import { X, ArrowLeftRight, CheckCircle2, MapPin, Send, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const SwapDetailsModal: React.FC = () => {
  const { selectedSwap, setSelectedSwap, createRequest } = useApp();

  const [message, setMessage] = useState('');
  const [preferredTime, setPreferredTime] = useState('This Saturday, 10:00 AM');
  const [preferredMode, setPreferredMode] = useState<'Online' | 'Offline'>('Online');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!selectedSwap) return null;

  const handleSendSwap = (e: React.FormEvent) => {
    e.preventDefault();
    createRequest({
      student: selectedSwap.student,
      requestedSkill: selectedSwap.teaches,
      offeredSkill: selectedSwap.wantsToLearn,
      isSwap: true,
      message: message.trim() || `Hi ${selectedSwap.student.name}, I would love to swap skills! I can teach ${selectedSwap.wantsToLearn} in return for learning ${selectedSwap.teaches}.`,
      preferredTime,
      preferredMode
    });
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setMessage('');
      setSelectedSwap(null);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div
        className="relative w-full max-w-lg rounded-2xl border shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        style={{
          backgroundColor: 'var(--color-card-bg)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-primary-text)'
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: 'var(--color-border-subtle)' }}>
          <div className="flex items-center gap-2">
            <ArrowLeftRight className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            <h3 className="font-semibold text-base">Skill Swap Details</h3>
          </div>
          <button
            onClick={() => setSelectedSwap(null)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {isSuccess ? (
            <div className="py-12 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400 flex items-center justify-center mb-3">
                <Check className="w-6 h-6 stroke-[3]" />
              </div>
              <h4 className="text-base font-bold">Swap Request Sent!</h4>
              <p className="text-xs text-slate-500 mt-1 max-w-xs">
                Your proposal has been sent to {selectedSwap.student.name}. You can track it under Requests.
              </p>
            </div>
          ) : (
            <>
              {/* Partner Profile Snapshot */}
              <div className="flex items-center gap-3.5 mb-5">
                <img
                  src={selectedSwap.student.avatar}
                  alt={selectedSwap.student.name}
                  className="w-13 h-13 rounded-full object-cover border"
                  style={{ borderColor: 'var(--color-border)' }}
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-semibold text-base">{selectedSwap.student.name}</h4>
                    {selectedSwap.student.verified && (
                      <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    )}
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300 ml-1">
                      {selectedSwap.matchPercentage}% Compatibility
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">{selectedSwap.student.college}</p>
                  <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3" />
                    <span>{selectedSwap.student.year} • {selectedSwap.student.city}</span>
                  </p>
                </div>
              </div>

              {/* Two-way Exchange Breakdown */}
              <div
                className="rounded-xl p-4 border mb-5"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)'
                }}
              >
                <div className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
                  Exchange Proposal
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex-1 p-3 rounded-lg border bg-white dark:bg-slate-900" style={{ borderColor: 'var(--color-border)' }}>
                    <span className="text-[10px] font-semibold text-slate-400 block uppercase">You Teach</span>
                    <span className="font-bold text-sm block mt-0.5 text-slate-800 dark:text-slate-100">
                      {selectedSwap.wantsToLearn}
                    </span>
                    <span className="text-[10px] text-teal-600 dark:text-teal-400 font-medium">
                      ({selectedSwap.wantsToLearnLevel || 'Basics'})
                    </span>
                  </div>

                  <div className="p-2 rounded-full border bg-slate-100 dark:bg-slate-800 shrink-0" style={{ borderColor: 'var(--color-border)' }}>
                    <ArrowLeftRight className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  </div>

                  <div className="flex-1 p-3 rounded-lg border bg-white dark:bg-slate-900" style={{ borderColor: 'var(--color-border)' }}>
                    <span className="text-[10px] font-semibold text-slate-400 block uppercase">{selectedSwap.student.name} Teaches</span>
                    <span className="font-bold text-sm block mt-0.5 text-teal-600 dark:text-teal-400">
                      {selectedSwap.teaches}
                    </span>
                    <span className="text-[10px] text-slate-500 font-medium">
                      ({selectedSwap.teachesLevel || 'Advanced'})
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 mt-3 pt-3 border-t leading-relaxed" style={{ borderColor: 'var(--color-border-subtle)' }}>
                  {selectedSwap.explanation}
                </p>
              </div>

              {/* Send Swap Request Form */}
              <form onSubmit={handleSendSwap} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Custom Message
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder={`Hi ${selectedSwap.student.name}, I would love to swap skills! When are you free?`}
                    className="w-full p-2.5 rounded-lg border text-xs outline-none focus:ring-1"
                    style={{
                      backgroundColor: 'var(--color-input)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-primary-text)'
                    }}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Preferred Time Slot
                    </label>
                    <input
                      type="text"
                      value={preferredTime}
                      onChange={e => setPreferredTime(e.target.value)}
                      placeholder="e.g. Saturday 10:00 AM"
                      className="w-full px-3 py-2 rounded-lg border text-xs outline-none"
                      style={{
                        backgroundColor: 'var(--color-input)',
                        borderColor: 'var(--color-border)',
                        color: 'var(--color-primary-text)'
                      }}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Session Mode
                    </label>
                    <select
                      value={preferredMode}
                      onChange={e => setPreferredMode(e.target.value as 'Online' | 'Offline')}
                      className="w-full px-3 py-2 rounded-lg border text-xs outline-none"
                      style={{
                        backgroundColor: 'var(--color-input)',
                        borderColor: 'var(--color-border)',
                        color: 'var(--color-primary-text)'
                      }}
                    >
                      <option value="Online">Online (Google Meet / Zoom)</option>
                      <option value="Offline">Offline (Campus Meetup)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedSwap(null)}
                    className="px-4 py-2 rounded-lg text-xs font-medium border text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                    style={{ borderColor: 'var(--color-border)' }}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg text-xs font-semibold text-white flex items-center gap-1.5 transition-opacity hover:opacity-90 shadow-xs"
                    style={{ backgroundColor: 'var(--color-teal)' }}
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send Swap Request
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
