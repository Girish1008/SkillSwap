import React, { useState } from 'react';
import { ArrowLeftRight, CheckCircle2, MapPin, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { SkillSwapMatch } from '../types';

export const SkillSwaps: React.FC = () => {
  const { swapMatches, setSelectedSwap } = useApp();
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'Online' | 'Offline'>('All');

  const filteredSwaps = swapMatches.filter((swap: SkillSwapMatch) => {
    if (selectedFilter === 'All') return true;
    return swap.preferredMode === 'Both' || swap.preferredMode === selectedFilter;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--color-primary-text)' }}>
            Reciprocal Skill Swaps
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--color-secondary-text)' }}>
            Students whose learning goals match the skills you teach, and vice-versa.
          </p>
        </div>

        {/* Mode filter buttons */}
        <div className="flex items-center gap-2 p-1 rounded-lg border text-xs self-start" style={{ backgroundColor: 'var(--color-card-bg)', borderColor: 'var(--color-border)' }}>
          {(['All', 'Online', 'Offline'] as const).map(mode => (
            <button
              key={mode}
              onClick={() => setSelectedFilter(mode)}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
                selectedFilter === mode
                  ? 'bg-teal-600 text-white font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Reciprocal Matches Grid */}
      {filteredSwaps.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSwaps.map((match: SkillSwapMatch) => (
            <div
              key={match.id}
              className="rounded-xl border p-5 flex flex-col justify-between hover:shadow-md transition-shadow"
              style={{
                backgroundColor: 'var(--color-card-bg)',
                borderColor: 'var(--color-border)'
              }}
            >
              <div>
                {/* Student info & match badge */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={match.student.avatar}
                      alt={match.student.name}
                      className="w-12 h-12 rounded-full object-cover border shrink-0"
                      style={{ borderColor: 'var(--color-border)' }}
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-semibold text-base truncate" style={{ color: 'var(--color-primary-text)' }}>
                          {match.student.name}
                        </h3>
                        {match.student.verified && (
                          <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                        )}
                      </div>
                      <p className="text-xs truncate font-medium text-slate-500">
                        {match.student.college}
                      </p>
                      <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3" />
                        <span>{match.student.year} • {match.student.city}</span>
                      </p>
                    </div>
                  </div>

                  <span
                    className="px-2.5 py-1 rounded-md text-xs font-semibold shrink-0 border"
                    style={{
                      backgroundColor: 'var(--color-teal-badge-bg)',
                      color: 'var(--color-teal-badge-text)',
                      borderColor: 'var(--color-teal-badge-border)'
                    }}
                  >
                    {match.matchPercentage}% Match
                  </span>
                </div>

                {/* Exchange Panels */}
                <div
                  className="rounded-lg p-3.5 my-3.5 border flex flex-col gap-2.5"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border-subtle)'
                  }}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[11px] uppercase tracking-wider text-slate-400">
                      Teaches You
                    </span>
                    <span className="font-semibold px-2 py-0.5 rounded text-teal-700 dark:text-teal-300 bg-white dark:bg-slate-900 border" style={{ borderColor: 'var(--color-border)' }}>
                      {match.teaches}
                    </span>
                  </div>

                  <div className="relative flex items-center justify-center my-0.5">
                    <div className="w-full border-t" style={{ borderColor: 'var(--color-border)' }} />
                    <div className="absolute p-1 rounded-full border bg-white dark:bg-slate-900" style={{ borderColor: 'var(--color-border)' }}>
                      <ArrowLeftRight className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[11px] uppercase tracking-wider text-slate-400">
                      Wants From You
                    </span>
                    <span className="font-semibold px-2 py-0.5 rounded text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 border" style={{ borderColor: 'var(--color-border)' }}>
                      {match.wantsToLearn}
                    </span>
                  </div>
                </div>

                {/* Match explanation & availability */}
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                  {match.explanation}
                </p>

                <div className="pt-2 border-t text-[11px] text-slate-400 space-y-1" style={{ borderColor: 'var(--color-border-subtle)' }}>
                  <div>
                    <span className="font-medium text-slate-500">Mode:</span> {match.preferredMode}
                  </div>
                  <div>
                    <span className="font-medium text-slate-500">Availability:</span> {match.availability}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 pt-3 border-t flex items-center gap-2" style={{ borderColor: 'var(--color-border-subtle)' }}>
                <button
                  type="button"
                  onClick={() => setSelectedSwap(match)}
                  className="flex-1 py-2 px-3 rounded-lg text-xs font-semibold border text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  style={{ borderColor: 'var(--color-border)' }}
                >
                  View Details
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedSwap(match)}
                  className="flex-1 py-2 px-3 rounded-lg text-xs font-semibold text-white flex items-center justify-center gap-1 shadow-xs transition-opacity hover:opacity-90"
                  style={{ backgroundColor: 'var(--color-teal)' }}
                >
                  <Send className="w-3 h-3" />
                  Send Swap Request
                </button>
              </div>
            </div>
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
          <ArrowLeftRight className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="font-bold text-base text-slate-700 dark:text-slate-200">
            No reciprocal skill swaps found
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Try switching the filter to "All", or update the skills you can teach in your profile to discover new complementary peer matches.
          </p>
        </div>
      )}
    </div>
  );
};
