import React from 'react';
import { Star, CheckCircle2, MapPin } from 'lucide-react';
import type { StudentProfile } from '../../types';
import { useApp } from '../../context/AppContext';

interface StudentCardProps {
  student: StudentProfile;
  showRequestAction?: boolean;
}

export const StudentCard: React.FC<StudentCardProps> = ({
  student,
  showRequestAction = false
}) => {
  const { setSelectedStudent, setSelectedRequestToLearn } = useApp();

  return (
    <div
      className="rounded-xl border p-4 sm:p-5 transition-all duration-200 hover:shadow-md flex flex-col justify-between"
      style={{
        backgroundColor: 'var(--color-card-bg)',
        borderColor: 'var(--color-border)'
      }}
    >
      <div>
        {/* Header: Avatar, Name, Rating */}
        <div className="flex items-start gap-3">
          <img
            src={student.avatar}
            alt={student.name}
            className="w-11 h-11 rounded-full object-cover shrink-0 border"
            style={{ borderColor: 'var(--color-border)' }}
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1">
              <div className="flex items-center gap-1.5 min-w-0">
                <h4 className="font-semibold text-sm truncate" style={{ color: 'var(--color-primary-text)' }}>
                  {student.name}
                </h4>
                {student.verified && (
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                )}
              </div>
              {/* Rating */}
              <div className="flex items-center gap-1 text-xs shrink-0 font-medium">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span style={{ color: 'var(--color-primary-text)' }}>{student.rating}</span>
                <span className="text-[11px]" style={{ color: 'var(--color-muted-text)' }}>
                  ({student.reviewsCount})
                </span>
              </div>
            </div>

            <p className="text-xs truncate font-medium mt-0.5" style={{ color: 'var(--color-secondary-text)' }}>
              {student.college}
            </p>
            <p className="text-[11px] flex items-center gap-1 mt-0.5" style={{ color: 'var(--color-muted-text)' }}>
              <MapPin className="w-3 h-3" />
              <span>{student.year} • {student.city}</span>
            </p>
          </div>
        </div>

        {/* Skills Offered */}
        <div className="mt-4">
          <span className="text-[11px] font-medium uppercase tracking-wider block mb-1.5" style={{ color: 'var(--color-muted-text)' }}>
            Skills Offered
          </span>
          <div className="flex flex-wrap gap-1.5">
            {student.skillsTeach.map(skill => (
              <span
                key={skill.id}
                className="text-xs px-2.5 py-1 rounded-md font-medium border"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border-subtle)',
                  color: 'var(--color-primary-text)'
                }}
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-5 pt-3 border-t flex items-center gap-2" style={{ borderColor: 'var(--color-border-subtle)' }}>
        <button
          onClick={() => setSelectedStudent(student)}
          className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-colors ${
            showRequestAction ? 'flex-1 text-center' : 'w-full text-center'
          }`}
          style={{
            backgroundColor: 'var(--color-card-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-primary-text)'
          }}
          onMouseEnter={e => {
            e.currentTarget.style.backgroundColor = 'var(--color-surface)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.backgroundColor = 'var(--color-card-bg)';
          }}
        >
          View Profile
        </button>

        {showRequestAction && (
          <button
            onClick={() => setSelectedRequestToLearn({ student })}
            className="flex-1 py-2 px-3 rounded-lg text-xs font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--color-teal)' }}
          >
            Request to Learn
          </button>
        )}
      </div>
    </div>
  );
};
