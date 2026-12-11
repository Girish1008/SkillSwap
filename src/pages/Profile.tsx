import React from 'react';
import {
  CheckCircle2,
  AlertCircle,
  MapPin,
  Mail,
  GraduationCap,
  Calendar,
  Star,
  Plus,
  Trash2,
  Edit2,
  Video
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { SkillItem } from '../types';

export const Profile: React.FC = () => {
  const {
    currentStudent,
    setIsEditProfileModalOpen,
    setIsAddSkillModalOpen,
    removeSkill,
    toggleProfileCompletion
  } = useApp();

  return (
    <div className="space-y-6 pb-12">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--color-primary-text)' }}>
            My Profile
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--color-secondary-text)' }}>
            Manage your personal academic details, skills offered, and learning interests.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Profile completion toggle (demo control) */}
          <button
            type="button"
            onClick={toggleProfileCompletion}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border flex items-center gap-1.5 transition-colors ${
              currentStudent.isComplete
                ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300'
                : 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300'
            }`}
            title="Click to toggle profile completion state and observe header avatar red dot"
          >
            {currentStudent.isComplete ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Profile: Complete</span>
              </>
            ) : (
              <>
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Profile: Incomplete (Red dot active)</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsEditProfileModalOpen(true)}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-white flex items-center gap-1.5 shadow-xs transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--color-teal)' }}
          >
            <Edit2 className="w-3.5 h-3.5" />
            Edit Profile
          </button>
        </div>
      </div>

      {/* Incomplete profile warning banner (ONLY inside Profile page, NOT on dashboard) */}
      {!currentStudent.isComplete && (
        <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/70 dark:border-rose-900/60 dark:bg-rose-950/30 text-rose-800 dark:text-rose-300 text-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 dark:text-rose-400" />
            <span>
              Your profile is currently marked incomplete. A small indicator dot appears on your top header avatar until your profile is finalized.
            </span>
          </div>
          <button
            onClick={toggleProfileCompletion}
            className="px-3 py-1 rounded bg-rose-600 text-white font-medium hover:bg-rose-700 shrink-0"
          >
            Mark as Complete
          </button>
        </div>
      )}

      {/* Main Student Info Card */}
      <div
        className="rounded-xl border p-6 transition-colors"
        style={{
          backgroundColor: 'var(--color-card-bg)',
          borderColor: 'var(--color-border)'
        }}
      >
        <div className="flex flex-col sm:flex-row items-start gap-5">
          <div className="relative">
            <img
              src={currentStudent.avatar}
              alt={currentStudent.name}
              className="w-20 h-20 rounded-full object-cover border-2 shadow-xs"
              style={{ borderColor: 'var(--color-teal)' }}
            />
            {!currentStudent.isComplete && (
              <span
                className="absolute top-0 right-0 w-3.5 h-3.5 bg-rose-500 rounded-full ring-2 ring-white dark:ring-slate-900"
                title="Profile incomplete"
              />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-bold" style={{ color: 'var(--color-primary-text)' }}>
                {currentStudent.name}
              </h2>
              {currentStudent.verified && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verified Student
                </span>
              )}
            </div>

            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 text-xs text-slate-500">
              <div className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-slate-400" />
                <span className="truncate">{currentStudent.college}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-slate-700 dark:text-slate-300">{currentStudent.department}</span>
                <span>({currentStudent.year})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span>{currentStudent.city}, Tamil Nadu</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-slate-400" />
                <span>{currentStudent.email}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Video className="w-4 h-4 text-slate-400" />
                <span>Preferred: {currentStudent.preferredMode}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span className="truncate">{currentStudent.availability}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t text-xs text-slate-600 dark:text-slate-300 leading-relaxed" style={{ borderColor: 'var(--color-border-subtle)' }}>
              <p>{currentStudent.bio}</p>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-5 border-t text-center" style={{ borderColor: 'var(--color-border-subtle)' }}>
          <div>
            <div className="flex items-center justify-center gap-1 text-base font-bold text-amber-500">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{currentStudent.rating}</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">Rating ({currentStudent.reviewsCount} reviews)</p>
          </div>
          <div>
            <div className="text-base font-bold text-teal-600 dark:text-teal-400">
              {currentStudent.completedSessions}
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">Completed Sessions</p>
          </div>
          <div>
            <div className="text-base font-bold text-slate-800 dark:text-slate-200">
              {currentStudent.skillsTeach.length} / {currentStudent.skillsLearn.length}
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">Teach / Learn Skills</p>
          </div>
        </div>
      </div>

      {/* Skills Management Section: Two Columns (Teach vs Learn) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Column 1: Skills I Can Teach */}
        <div
          className="rounded-xl border p-5 transition-colors space-y-4"
          style={{
            backgroundColor: 'var(--color-card-bg)',
            borderColor: 'var(--color-border)'
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm sm:text-base" style={{ color: 'var(--color-primary-text)' }}>
                Skills I Can Teach
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Skills you are confident mentoring others in.
              </p>
            </div>
            <button
              onClick={() => setIsAddSkillModalOpen({ type: 'teach' })}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1 text-teal-600 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-950/40"
              style={{ borderColor: 'var(--color-teal)' }}
            >
              <Plus className="w-3.5 h-3.5" /> Add Skill
            </button>
          </div>

          <div className="space-y-2.5">
            {currentStudent.skillsTeach.map((skill: SkillItem) => (
              <div
                key={skill.id}
                className="p-3 rounded-lg border flex items-center justify-between gap-3 text-xs"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border-subtle)'
                }}
              >
                <div>
                  <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm">
                    {skill.name}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {skill.category} • <span className="font-medium text-teal-600 dark:text-teal-400">{skill.level}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => removeSkill('teach', skill.id)}
                  className="p-1.5 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
                  title="Remove skill"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Column 2: Skills I Want to Learn */}
        <div
          className="rounded-xl border p-5 transition-colors space-y-4"
          style={{
            backgroundColor: 'var(--color-card-bg)',
            borderColor: 'var(--color-border)'
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm sm:text-base" style={{ color: 'var(--color-primary-text)' }}>
                Skills I Want to Learn
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Skills you want to master through reciprocal swaps.
              </p>
            </div>
            <button
              onClick={() => setIsAddSkillModalOpen({ type: 'learn' })}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1 text-teal-600 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-950/40"
              style={{ borderColor: 'var(--color-teal)' }}
            >
              <Plus className="w-3.5 h-3.5" /> Add Skill
            </button>
          </div>

          <div className="space-y-2.5">
            {currentStudent.skillsLearn.map((skill: SkillItem) => (
              <div
                key={skill.id}
                className="p-3 rounded-lg border flex items-center justify-between gap-3 text-xs"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border-subtle)'
                }}
              >
                <div>
                  <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm">
                    {skill.name}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {skill.category} • <span className="font-medium text-slate-600 dark:text-slate-300">{skill.level}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => removeSkill('learn', skill.id)}
                  className="p-1.5 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
                  title="Remove skill"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
