import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Users, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StudentCard } from '../components/cards/StudentCard';
import { SKILL_CATEGORIES, TN_COLLEGES } from '../data/mockSkills';
import type { StudentProfile, SkillItem } from '../types';

export const DiscoverSkills: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const { students } = useApp();

  const [search, setSearch] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState('All Skills');
  const [modeFilter, setModeFilter] = useState<'All' | 'Online' | 'Offline'>('All');
  const [selectedCollege, setSelectedCollege] = useState('All Colleges');
  const [selectedLevel, setSelectedLevel] = useState('All Levels');
  const [selectedCity, setSelectedCity] = useState('All Cities');

  useEffect(() => {
    if (initialQuery) {
      setSearch(initialQuery);
    }
  }, [initialQuery]);

  const filteredStudents = useMemo(() => {
    return students.filter((student: StudentProfile) => {
      const q = search.toLowerCase().trim();

      const matchesSearch =
        !q ||
        student.name.toLowerCase().includes(q) ||
        student.college.toLowerCase().includes(q) ||
        student.city.toLowerCase().includes(q) ||
        student.skillsTeach.some((s: SkillItem) => s.name.toLowerCase().includes(q));

      const matchesCategory =
        selectedCategory === 'All Skills' ||
        student.skillsTeach.some((s: SkillItem) => s.category === selectedCategory);

      const matchesMode =
        modeFilter === 'All' ||
        student.preferredMode === 'Both' ||
        student.preferredMode === modeFilter;

      const matchesCollege =
        selectedCollege === 'All Colleges' ||
        student.college.toLowerCase().includes(selectedCollege.toLowerCase().split(' ')[0]);

      const matchesLevel =
        selectedLevel === 'All Levels' ||
        student.skillsTeach.some((s: SkillItem) => s.level === selectedLevel);

      const matchesCity =
        selectedCity === 'All Cities' ||
        student.city.toLowerCase() === selectedCity.toLowerCase();

      return (
        matchesSearch &&
        matchesCategory &&
        matchesMode &&
        matchesCollege &&
        matchesLevel &&
        matchesCity
      );
    });
  }, [students, search, selectedCategory, modeFilter, selectedCollege, selectedLevel, selectedCity]);

  const resetAllFilters = () => {
    setSearch('');
    setSelectedCategory('All Skills');
    setModeFilter('All');
    setSelectedCollege('All Colleges');
    setSelectedLevel('All Levels');
    setSelectedCity('All Cities');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--color-primary-text)' }}>
          Discover Skills & Mentors
        </h1>
        <p className="text-sm mt-1" style={{ color: 'var(--color-secondary-text)' }}>
          Find college peers across Tamil Nadu ready to teach programming, design, languages, and core skills.
        </p>
      </div>

      {/* Filter and Search Panel */}
      <div
        className="rounded-xl border p-5 transition-colors space-y-4"
        style={{
          backgroundColor: 'var(--color-card-bg)',
          borderColor: 'var(--color-border)'
        }}
      >
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by skill name, student name, college or city (e.g. Python, Anna University, Figma)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm outline-none border focus:ring-1"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-primary-text)'
            }}
          />
        </div>

        {/* Filter Controls Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 text-xs">
          {/* Category */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Category</label>
            <select
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              className="w-full px-2.5 py-2 rounded-lg border outline-none cursor-pointer"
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
          </div>

          {/* Mode */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Mode</label>
            <select
              value={modeFilter}
              onChange={e => setModeFilter(e.target.value as any)}
              className="w-full px-2.5 py-2 rounded-lg border outline-none cursor-pointer"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-primary-text)'
              }}
            >
              <option value="All">All Modes</option>
              <option value="Online">Online Only</option>
              <option value="Offline">Offline Meetups</option>
            </select>
          </div>

          {/* College */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">College</label>
            <select
              value={selectedCollege}
              onChange={e => setSelectedCollege(e.target.value)}
              className="w-full px-2.5 py-2 rounded-lg border outline-none cursor-pointer"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-primary-text)'
              }}
            >
              {TN_COLLEGES.map((col: string) => (
                <option key={col} value={col}>
                  {col}
                </option>
              ))}
            </select>
          </div>

          {/* Skill Level */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Skill Level</label>
            <select
              value={selectedLevel}
              onChange={e => setSelectedLevel(e.target.value)}
              className="w-full px-2.5 py-2 rounded-lg border outline-none cursor-pointer"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-primary-text)'
              }}
            >
              <option value="All Levels">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          {/* City */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">City / Region</label>
            <select
              value={selectedCity}
              onChange={e => setSelectedCity(e.target.value)}
              className="w-full px-2.5 py-2 rounded-lg border outline-none cursor-pointer"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-primary-text)'
              }}
            >
              <option value="All Cities">All Cities</option>
              <option value="Chennai">Chennai</option>
              <option value="Coimbatore">Coimbatore</option>
              <option value="Madurai">Madurai</option>
              <option value="Trichy">Trichy</option>
            </select>
          </div>
        </div>

        {/* Status / Reset */}
        <div className="flex items-center justify-between pt-1 border-t text-xs text-slate-500" style={{ borderColor: 'var(--color-border-subtle)' }}>
          <span>
            Showing <strong className="text-slate-800 dark:text-slate-100">{filteredStudents.length}</strong> student peer mentors
          </span>
          {(search || selectedCategory !== 'All Skills' || modeFilter !== 'All' || selectedCollege !== 'All Colleges' || selectedLevel !== 'All Levels' || selectedCity !== 'All Cities') && (
            <button
              onClick={resetAllFilters}
              className="text-rose-500 hover:underline flex items-center gap-1 font-medium"
            >
              <RotateCcw className="w-3 h-3" />
              Reset all filters
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {filteredStudents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredStudents.map((student: StudentProfile) => (
            <StudentCard
              key={student.id}
              student={student}
              showRequestAction={true}
            />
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
          <Users className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="font-bold text-base text-slate-700 dark:text-slate-200">
            No matching students found
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Try adjusting your search keywords, clearing category filters, or selecting "All Colleges".
          </p>
          <button
            onClick={resetAllFilters}
            className="mt-4 px-4 py-2 rounded-lg text-xs font-semibold text-white shadow-xs"
            style={{ backgroundColor: 'var(--color-teal)' }}
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
};
