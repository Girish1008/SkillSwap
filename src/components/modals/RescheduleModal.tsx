import React, { useState } from 'react';
import { X, Calendar, Clock, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const RescheduleModal: React.FC = () => {
  const {
    selectedSession,
    setSelectedSession,
    isRescheduleModalOpen,
    setIsRescheduleModalOpen,
    rescheduleSession
  } = useApp();

  const [date, setDate] = useState('24 August');
  const [time, setTime] = useState('11:00 AM – 12:00 PM');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isRescheduleModalOpen || !selectedSession) return null;

  const handleReschedule = (e: React.FormEvent) => {
    e.preventDefault();
    rescheduleSession(selectedSession.id, date, time);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setIsRescheduleModalOpen(false);
      setSelectedSession(null);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div
        className="relative w-full max-w-sm rounded-2xl border shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        style={{
          backgroundColor: 'var(--color-card-bg)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-primary-text)'
        }}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: 'var(--color-border-subtle)' }}>
          <h3 className="font-semibold text-sm">Reschedule Session</h3>
          <button
            onClick={() => setIsRescheduleModalOpen(false)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5">
          {isSuccess ? (
            <div className="py-6 text-center">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400 flex items-center justify-center mx-auto mb-2">
                <Check className="w-5 h-5 stroke-[3]" />
              </div>
              <h4 className="text-sm font-bold">Session Rescheduled!</h4>
              <p className="text-xs text-slate-500 mt-1">Updated for {date} at {time}</p>
            </div>
          ) : (
            <form onSubmit={handleReschedule} className="space-y-3.5">
              <div className="text-xs text-slate-500 mb-2">
                Rescheduling <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedSession.skill}</span> with {selectedSession.partner.name}.
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">New Date</label>
                <div className="relative">
                  <input
                    type="text"
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    placeholder="e.g. 24 August"
                    className="w-full pl-9 pr-3 py-2 rounded-lg border text-xs outline-none"
                    style={{
                      backgroundColor: 'var(--color-input)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-primary-text)'
                    }}
                    required
                  />
                  <Calendar className="w-4 h-4 text-slate-400 absolute left-2.5 top-2.5" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">New Time Slot</label>
                <div className="relative">
                  <input
                    type="text"
                    value={time}
                    onChange={e => setTime(e.target.value)}
                    placeholder="e.g. 11:00 AM – 12:00 PM"
                    className="w-full pl-9 pr-3 py-2 rounded-lg border text-xs outline-none"
                    style={{
                      backgroundColor: 'var(--color-input)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-primary-text)'
                    }}
                    required
                  />
                  <Clock className="w-4 h-4 text-slate-400 absolute left-2.5 top-2.5" />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsRescheduleModalOpen(false)}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-medium border text-slate-700 dark:text-slate-300 hover:bg-slate-100"
                  style={{ borderColor: 'var(--color-border)' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg text-xs font-semibold text-white"
                  style={{ backgroundColor: 'var(--color-teal)' }}
                >
                  Confirm Reschedule
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
