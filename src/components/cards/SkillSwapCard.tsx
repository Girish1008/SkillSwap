import React from 'react';
import { ArrowLeftRight, CheckCircle2, MapPin } from 'lucide-react';
import type { SkillSwapMatch } from '../../types';
import { useApp } from '../../context/AppContext';

interface SkillSwapCardProps {
  match: SkillSwapMatch;
}

export const SkillSwapCard: React.FC<SkillSwapCardProps> = ({ match }) => {
  const { setSelectedSwap } = useApp();

  return (
    <div
      className="rounded-xl border transition-all duration-200 hover:shadow-md flex flex-col justify-between overflow-hidden"
      style={{
        backgroundColor: 'var(--color-card-bg)',
        borderColor: 'var(--color-border)'
      }}
    >
      <div className="p-5">
        {/* Header: Student Info + Match Badge */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={match.student.avatar}
              alt={match.student.name}
              className="w-11 h-11 rounded-full object-cover shrink-0 border"
              style={{ borderColor: 'var(--color-border)' }}
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="font-semibold text-sm sm:text-base leading-snug truncate" style={{ color: 'var(--color-primary-text)' }}>
                  {match.student.name}
                </h3>
                {match.student.verified && (
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-teal-600 dark:text-teal-400" />
                )}
              </div>
              <p className="text-xs truncate font-medium" style={{ color: 'var(--color-secondary-text)' }}>
                {match.student.college}
              </p>
              <p className="text-[11px] flex items-center gap-1 mt-0.5" style={{ color: 'var(--color-muted-text)' }}>
                <MapPin className="w-3 h-3" />
                <span>{match.student.year} • {match.student.city}</span>
              </p>
            </div>
          </div>

          {/* Match badge */}
          <div
            className="px-2.5 py-1 rounded-md text-xs font-semibold shrink-0 border"
            style={{
              backgroundColor: 'var(--color-teal-badge-bg)',
              color: 'var(--color-teal-badge-text)',
              borderColor: 'var(--color-teal-badge-border)'
            }}
          >
            {match.matchPercentage}% Match
          </div>
        </div>

        {/* Reciprocal Skills Exchange Panels */}
        <div
          className="rounded-lg p-3 my-3 border flex flex-col gap-2.5"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border-subtle)'
          }}
        >
          {/* Teaches Panel */}
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[11px] uppercase tracking-wider" style={{ color: 'var(--color-muted-text)' }}>
              Teaches
            </span>
            <span
              className="font-semibold px-2 py-0.5 rounded text-xs"
              style={{
                backgroundColor: 'var(--color-card-bg)',
                color: 'var(--color-teal-contrast)',
                border: '1px solid var(--color-border)'
              }}
            >
              {match.teaches}
            </span>
          </div>

          {/* Reciprocal Arrow Divider */}
          <div className="relative flex items-center justify-center my-0.5">
            <div className="w-full border-t" style={{ borderColor: 'var(--color-border)' }} />
            <div
              className="absolute p-1 rounded-full border bg-white dark:bg-slate-900"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <ArrowLeftRight className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            </div>
          </div>

          {/* Wants to learn Panel */}
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[11px] uppercase tracking-wider" style={{ color: 'var(--color-muted-text)' }}>
              Wants to learn
            </span>
            <span
              className="font-semibold px-2 py-0.5 rounded text-xs"
              style={{
                backgroundColor: 'var(--color-card-bg)',
                color: 'var(--color-primary-text)',
                border: '1px solid var(--color-border)'
              }}
            >
              {match.wantsToLearn}
            </span>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-5 pb-5 pt-1">
        <button
          onClick={() => setSelectedSwap(match)}
          className="w-full py-2.5 px-4 rounded-lg text-xs font-semibold transition-colors duration-150 flex items-center justify-center gap-1.5 border"
          style={{
            backgroundColor: 'var(--color-card-bg)',
            borderColor: 'var(--color-teal)',
            color: 'var(--color-teal-contrast)'
          }}
          onMouseEnter={e => {
            e.currentTarget.style.backgroundColor = 'var(--color-teal-light)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.backgroundColor = 'var(--color-card-bg)';
          }}
        >
          View Swap Details
        </button>
      </div>
    </div>
  );
};
