import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowLeftRight,
  Calendar,
  Users,
  ChevronRight,
  ChevronDown
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SkillSwapCard } from '../components/cards/SkillSwapCard';
import { SessionCard } from '../components/cards/SessionCard';
import { StudentCard } from '../components/cards/StudentCard';
import { TN_COLLEGES, SKILL_CATEGORIES } from '../data/mockSkills';
import type { SkillSwapMatch, StudentProfile, SessionItem } from '../types';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { currentStudent, swapMatches, sessions, students } = useApp();

  // Search & Filters state for Dashboard Section B
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Skills');
  const [modeFilter, setModeFilter] = useState<'All' | 'Online' | 'Offline'>('All');
  const [selectedCollege, setSelectedCollege] = useState('All Colleges');
  const [availabilityFilter, setAvailabilityFilter] = useState('All Availability');

  // Greeting time calculation
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  }, []);

  // Upcoming confirmed session (1 compact card)
  const upcomingSession = useMemo(() => {
    return sessions.find((s: SessionItem) => s.status === 'Confirmed');
  }, [sessions]);

  // Suggested students (exact four requested in prompt)
  const suggestedStudents = useMemo(() => {
    // Aditya M., Meera K., Rohan P., Divya S.
    return students.filter((s: StudentProfile) =>
      ['student-aditya', 'student-meera', 'student-rohan', 'student-divya'].includes(s.id)
    );
  }, [students]);

  // Filtered Swap matches based on search query / college / mode
  const filteredSwaps = useMemo(() => {
    return swapMatches.filter((swap: SkillSwapMatch) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        swap.teaches.toLowerCase().includes(q) ||
        swap.wantsToLearn.toLowerCase().includes(q) ||
        swap.student.name.toLowerCase().includes(q) ||
        swap.student.college.toLowerCase().includes(q);

      const matchesMode =
        modeFilter === 'All' ||
        swap.preferredMode === 'Both' ||
        swap.preferredMode === modeFilter;

      const matchesCollege =
        selectedCollege === 'All Colleges' ||
        swap.student.college.toLowerCase().includes(selectedCollege.toLowerCase().split(' ')[0]);

      return matchesSearch && matchesMode && matchesCollege;
    });
  }, [swapMatches, searchQuery, modeFilter, selectedCollege]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/discover?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="space-y-7 pb-10">
      {/* ========================================================= */}
      {/* A. GREETING                                               */}
      {/* ========================================================= */}
      <section className="pt-1">
        <h1
          className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight"
          style={{ color: 'var(--color-primary-text)' }}
        >
          {greeting}, {currentStudent.name.split(' ')[0]}! 👋
        </h1>
        <p
          className="text-sm sm:text-base mt-1"
          style={{ color: 'var(--color-secondary-text)' }}
        >
          What would you like to learn today?
        </p>
      </section>

      {/* ========================================================= */}
      {/* B. SKILL SEARCH AND FILTERS                               */}
      {/* ========================================================= */}
      <section
        className="rounded-xl border p-4 sm:p-5 shadow-xs transition-colors"
        style={{
          backgroundColor: 'var(--color-card-bg)',
          borderColor: 'var(--color-border)'
        }}
      >
        <form onSubmit={handleSearchSubmit} className="space-y-3.5">
          {/* Main search row */}
          <div className="flex flex-col sm:flex-row items-center gap-2.5">
            <div className="relative flex-1 w-full">
              <Search
                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4"
                style={{ color: 'var(--color-muted-text)' }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search for skills (e.g. Python, Figma, Public Speaking...)"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm outline-none border focus:ring-1"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-primary-text)'
                }}
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-2.5 rounded-lg text-sm font-semibold text-white transition-opacity hover:opacity-90 shrink-0"
              style={{ backgroundColor: 'var(--color-teal)' }}
            >
              Search
            </button>
          </div>

          {/* Filters row: All Skills, Online, Offline, Nearby Colleges, Availability */}
          <div className="flex items-center gap-2 flex-wrap pt-1 text-xs">
            {/* Category Filter */}
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value)}
                className="px-3 py-1.5 rounded-lg border font-medium text-xs outline-none cursor-pointer pr-7 appearance-none"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-primary-text)'
                }}
              >
                {SKILL_CATEGORIES.map((cat: string) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" />
            </div>

            {/* Mode Filters (Online / Offline toggles) */}
            <button
              type="button"
              onClick={() => setModeFilter(prev => (prev === 'Online' ? 'All' : 'Online'))}
              className={`px-3 py-1.5 rounded-lg border font-medium text-xs transition-colors ${
                modeFilter === 'Online'
                  ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 font-semibold'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
              style={{
                borderColor: modeFilter === 'Online' ? 'var(--color-teal)' : 'var(--color-border)'
              }}
            >
              Online
            </button>

            <button
              type="button"
              onClick={() => setModeFilter(prev => (prev === 'Offline' ? 'All' : 'Offline'))}
              className={`px-3 py-1.5 rounded-lg border font-medium text-xs transition-colors ${
                modeFilter === 'Offline'
                  ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 font-semibold'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
              style={{
                borderColor: modeFilter === 'Offline' ? 'var(--color-teal)' : 'var(--color-border)'
              }}
            >
              Offline
            </button>

            {/* Nearby Colleges Filter */}
            <div className="relative">
              <select
                value={selectedCollege}
                onChange={e => setSelectedCollege(e.target.value)}
                className="px-3 py-1.5 rounded-lg border font-medium text-xs outline-none cursor-pointer pr-7 appearance-none"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-primary-text)'
                }}
              >
                {TN_COLLEGES.map((col: string) => (
                  <option key={col} value={col}>
                    {col === 'All Colleges' ? 'Nearby Colleges' : col}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" />
            </div>

            {/* Availability Filter */}
            <div className="relative">
              <select
                value={availabilityFilter}
                onChange={e => setAvailabilityFilter(e.target.value)}
                className="px-3 py-1.5 rounded-lg border font-medium text-xs outline-none cursor-pointer pr-7 appearance-none"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-primary-text)'
                }}
              >
                <option value="All Availability">All Availability</option>
                <option value="Weekends">Weekends Only</option>
                <option value="Weekday Evenings">Weekday Evenings</option>
                <option value="Flexible">Flexible Schedule</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" />
            </div>

            {/* Reset filter indicator if active */}
            {(searchQuery || modeFilter !== 'All' || selectedCollege !== 'All Colleges' || selectedCategory !== 'All Skills' || availabilityFilter !== 'All Availability') && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setModeFilter('All');
                  setSelectedCollege('All Colleges');
                  setSelectedCategory('All Skills');
                  setAvailabilityFilter('All Availability');
                }}
                className="text-xs text-rose-500 hover:underline px-2 py-1"
              >
                Reset filters
              </button>
            )}
          </div>
        </form>
      </section>

      {/* ========================================================= */}
      {/* C. PERFECT SKILL SWAPS FOR YOU                            */}
      {/* ========================================================= */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className="w-6 h-6 rounded-md flex items-center justify-center text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/50"
            >
              <ArrowLeftRight className="w-4 h-4 stroke-[2.2]" />
            </div>
            <h2
              className="text-base sm:text-lg font-bold tracking-tight"
              style={{ color: 'var(--color-primary-text)' }}
            >
              Perfect Skill Swaps for You
            </h2>
          </div>

          <Link
            to="/skill-swaps"
            className="text-xs font-semibold text-teal-600 dark:text-teal-400 hover:underline flex items-center gap-0.5"
          >
            <span>View All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Three student cards horizontally on desktop */}
        {filteredSwaps.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filteredSwaps.slice(0, 3).map((match: SkillSwapMatch) => (
              <SkillSwapCard key={match.id} match={match} />
            ))}
          </div>
        ) : (
          <div
            className="rounded-xl border p-8 text-center text-xs text-slate-500"
            style={{
              backgroundColor: 'var(--color-card-bg)',
              borderColor: 'var(--color-border)'
            }}
          >
            No skill swap matches found with current filter criteria.
          </div>
        )}
      </section>

      {/* ========================================================= */}
      {/* D. UPCOMING SESSION                                       */}
      {/* ========================================================= */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className="w-6 h-6 rounded-md flex items-center justify-center text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/50"
            >
              <Calendar className="w-4 h-4 stroke-[2.2]" />
            </div>
            <h2
              className="text-base sm:text-lg font-bold tracking-tight"
              style={{ color: 'var(--color-primary-text)' }}
            >
              Upcoming Session
            </h2>
          </div>

          <Link
            to="/sessions"
            className="text-xs font-semibold text-teal-600 dark:text-teal-400 hover:underline flex items-center gap-0.5"
          >
            <span>View All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {upcomingSession ? (
          <SessionCard session={upcomingSession} variant="compact" />
        ) : (
          <div
            className="rounded-xl border p-6 text-center"
            style={{
              backgroundColor: 'var(--color-card-bg)',
              borderColor: 'var(--color-border)'
            }}
          >
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              No upcoming learning sessions scheduled
            </p>
            <p className="text-xs text-slate-400 mt-1 mb-3">
              Explore skills or accept reciprocal swap proposals to schedule a session.
            </p>
            <Link
              to="/discover"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white shadow-xs"
              style={{ backgroundColor: 'var(--color-teal)' }}
            >
              Discover Skills
            </Link>
          </div>
        )}
      </section>

      {/* ========================================================= */}
      {/* E. SUGGESTED FOR YOU                                      */}
      {/* ========================================================= */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className="w-6 h-6 rounded-md flex items-center justify-center text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/50"
            >
              <Users className="w-4 h-4 stroke-[2.2]" />
            </div>
            <h2
              className="text-base sm:text-lg font-bold tracking-tight"
              style={{ color: 'var(--color-primary-text)' }}
            >
              Suggested for You
            </h2>
          </div>

          <Link
            to="/discover"
            className="text-xs font-semibold text-teal-600 dark:text-teal-400 hover:underline flex items-center gap-0.5"
          >
            <span>View All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Four compact student cards in one row on wide desktop screens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {suggestedStudents.map((student: StudentProfile) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      </section>
    </div>
  );
};
