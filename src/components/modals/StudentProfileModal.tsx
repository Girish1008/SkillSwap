import React from 'react';
import {
  X,
  Star,
  CheckCircle2,
  MapPin,
  Calendar,
  BookOpen
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const StudentProfileModal: React.FC = () => {
  const {
    selectedStudent,
    setSelectedStudent,
    setSelectedRequestToLearn
  } = useApp();

  if (!selectedStudent) return null;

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
          <h3 className="font-semibold text-base">Student Profile</h3>
          <button
            onClick={() => setSelectedStudent(null)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[80vh] overflow-y-auto space-y-5">
          {/* Top Info */}
          <div className="flex items-start gap-4">
            <img
              src={selectedStudent.avatar}
              alt={selectedStudent.name}
              className="w-16 h-16 rounded-full object-cover border"
              style={{ borderColor: 'var(--color-border)' }}
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-lg leading-tight">{selectedStudent.name}</h4>
                {selectedStudent.verified && (
                  <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                )}
              </div>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300 mt-0.5">
                {selectedStudent.college}
              </p>
              <p className="text-xs text-slate-500">
                {selectedStudent.department} • {selectedStudent.year}
              </p>
              <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-1">
                <MapPin className="w-3 h-3" />
                <span>{selectedStudent.city}, Tamil Nadu</span>
              </p>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-2.5 p-3 rounded-xl border text-center" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border-subtle)' }}>
            <div>
              <div className="flex items-center justify-center gap-1 text-sm font-bold text-amber-500">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>{selectedStudent.rating}</span>
              </div>
              <span className="text-[10px] text-slate-400 font-medium">
                {selectedStudent.reviewsCount} Reviews
              </span>
            </div>

            <div>
              <div className="text-sm font-bold text-teal-600 dark:text-teal-400">
                {selectedStudent.completedSessions}
              </div>
              <span className="text-[10px] text-slate-400 font-medium">
                Sessions Completed
              </span>
            </div>

            <div>
              <div className="text-sm font-bold text-slate-700 dark:text-slate-200">
                {selectedStudent.preferredMode}
              </div>
              <span className="text-[10px] text-slate-400 font-medium">
                Teaching Mode
              </span>
            </div>
          </div>

          {/* Bio */}
          {selectedStudent.bio && (
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                About
              </span>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {selectedStudent.bio}
              </p>
            </div>
          )}

          {/* Skills Offered */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-2">
              Skills Offered (Teaches)
            </span>
            <div className="flex flex-wrap gap-2">
              {selectedStudent.skillsTeach.map(skill => (
                <div
                  key={skill.id}
                  className="px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-2"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)'
                  }}
                >
                  <span className="font-semibold text-slate-900 dark:text-slate-100">{skill.name}</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
                    {skill.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Wanted */}
          {selectedStudent.skillsLearn && selectedStudent.skillsLearn.length > 0 && (
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-2">
                Wants to Learn
              </span>
              <div className="flex flex-wrap gap-2">
                {selectedStudent.skillsLearn.map(skill => (
                  <div
                    key={skill.id}
                    className="px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-2 bg-slate-50 dark:bg-slate-900/60"
                    style={{ borderColor: 'var(--color-border-subtle)' }}
                  >
                    <span className="text-slate-700 dark:text-slate-300">{skill.name}</span>
                    <span className="text-[10px] text-slate-400">({skill.level})</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Availability */}
          {selectedStudent.availability && (
            <div className="p-3 rounded-lg border text-xs flex items-center gap-2" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border-subtle)' }}>
              <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
              <div>
                <span className="font-medium text-slate-700 dark:text-slate-300">Availability: </span>
                <span className="text-slate-500">{selectedStudent.availability}</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t flex items-center justify-end gap-2.5" style={{ borderColor: 'var(--color-border-subtle)' }}>
          <button
            type="button"
            onClick={() => setSelectedStudent(null)}
            className="px-4 py-2 rounded-lg text-xs font-medium border text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            style={{ borderColor: 'var(--color-border)' }}
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              const student = selectedStudent;
              setSelectedStudent(null);
              setSelectedRequestToLearn({ student });
            }}
            className="px-5 py-2 rounded-lg text-xs font-semibold text-white flex items-center gap-1.5 transition-opacity hover:opacity-90 shadow-xs"
            style={{ backgroundColor: 'var(--color-teal)' }}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Request to Learn / Swap
          </button>
        </div>
      </div>
    </div>
  );
};
