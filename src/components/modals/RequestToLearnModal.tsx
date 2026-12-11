import React, { useState } from 'react';
import { X, BookOpen, Send, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const RequestToLearnModal: React.FC = () => {
  const {
    selectedRequestToLearn,
    setSelectedRequestToLearn,
    currentStudent,
    createRequest
  } = useApp();

  const [selectedSkill, setSelectedSkill] = useState('');
  const [offeredSkill, setOfferedSkill] = useState('');
  const [isSwap, setIsSwap] = useState(false);
  const [message, setMessage] = useState('');
  const [preferredTime, setPreferredTime] = useState('Next Weekend, 11:00 AM');
  const [preferredMode, setPreferredMode] = useState<'Online' | 'Offline'>('Online');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!selectedRequestToLearn) return null;

  const { student, initialSkill } = selectedRequestToLearn;
  const currentSkill = selectedSkill || initialSkill || (student.skillsTeach[0]?.name ?? '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createRequest({
      student,
      requestedSkill: currentSkill,
      offeredSkill: isSwap ? offeredSkill || currentStudent.skillsTeach[0]?.name : undefined,
      isSwap,
      message: message.trim() || `Hi ${student.name}, I would love to learn ${currentSkill} from you!`,
      preferredTime,
      preferredMode
    });
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setSelectedRequestToLearn(null);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div
        className="relative w-full max-w-md rounded-2xl border shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        style={{
          backgroundColor: 'var(--color-card-bg)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-primary-text)'
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: 'var(--color-border-subtle)' }}>
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            <h3 className="font-semibold text-base">Request to Learn</h3>
          </div>
          <button
            onClick={() => setSelectedRequestToLearn(null)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {isSuccess ? (
            <div className="py-8 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400 flex items-center justify-center mb-3">
                <Check className="w-6 h-6 stroke-[3]" />
              </div>
              <h4 className="text-base font-bold">Request Sent Successfully!</h4>
              <p className="text-xs text-slate-500 mt-1">
                {student.name} will be notified of your learning request.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b" style={{ borderColor: 'var(--color-border-subtle)' }}>
                <img
                  src={student.avatar}
                  alt={student.name}
                  className="w-10 h-10 rounded-full object-cover border"
                  style={{ borderColor: 'var(--color-border)' }}
                />
                <div>
                  <h4 className="font-semibold text-sm">{student.name}</h4>
                  <p className="text-xs text-slate-500">{student.college}</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  Select Skill to Learn
                </label>
                <select
                  value={currentSkill}
                  onChange={e => setSelectedSkill(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border text-xs outline-none"
                  style={{
                    backgroundColor: 'var(--color-input)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-primary-text)'
                  }}
                >
                  {student.skillsTeach.map(s => (
                    <option key={s.id} value={s.name}>
                      {s.name} ({s.level})
                    </option>
                  ))}
                </select>
              </div>

              {/* Offer a skill in exchange */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="offerSwapCheck"
                  checked={isSwap}
                  onChange={e => setIsSwap(e.target.checked)}
                  className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
                />
                <label htmlFor="offerSwapCheck" className="text-xs font-medium cursor-pointer">
                  Offer one of your skills in exchange (Skill Swap)
                </label>
              </div>

              {isSwap && (
                <div>
                  <label className="block text-xs font-semibold mb-1 text-teal-600 dark:text-teal-400">
                    Your Skill Offered in Return
                  </label>
                  <select
                    value={offeredSkill || currentStudent.skillsTeach[0]?.name || ''}
                    onChange={e => setOfferedSkill(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border text-xs outline-none"
                    style={{
                      backgroundColor: 'var(--color-input)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-primary-text)'
                    }}
                  >
                    {currentStudent.skillsTeach.map(s => (
                      <option key={s.id} value={s.name}>
                        {s.name} ({s.level})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold mb-1">
                  Message / Goal
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder={`Hi ${student.name}, I want to learn the basics and build a mini project...`}
                  className="w-full p-2.5 rounded-lg border text-xs outline-none"
                  style={{
                    backgroundColor: 'var(--color-input)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-primary-text)'
                  }}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Preferred Time
                  </label>
                  <input
                    type="text"
                    value={preferredTime}
                    onChange={e => setPreferredTime(e.target.value)}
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
                    Mode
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
                    <option value="Online">Online</option>
                    <option value="Offline">Offline</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedRequestToLearn(null)}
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
                  Send Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
