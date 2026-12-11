import React, { useState } from 'react';
import { X, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SKILL_CATEGORIES } from '../../data/mockSkills';
import type { SkillLevel } from '../../types';

export const AddSkillModal: React.FC = () => {
  const { isAddSkillModalOpen, setIsAddSkillModalOpen, addSkill } = useApp();

  const [skillName, setSkillName] = useState('');
  const [level, setLevel] = useState<SkillLevel>('Intermediate');
  const [category, setCategory] = useState(SKILL_CATEGORIES[1]);

  if (!isAddSkillModalOpen) return null;

  const isTeach = isAddSkillModalOpen.type === 'teach';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (skillName.trim()) {
      addSkill(isAddSkillModalOpen.type, {
        name: skillName.trim(),
        level,
        category
      });
      setIsAddSkillModalOpen(null);
      setSkillName('');
    }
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
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: 'var(--color-border-subtle)' }}>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            <h3 className="font-semibold text-base">
              {isTeach ? 'Add Skill You Can Teach' : 'Add Skill You Want to Learn'}
            </h3>
          </div>
          <button
            onClick={() => setIsAddSkillModalOpen(null)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Skill Name</label>
            <input
              type="text"
              value={skillName}
              onChange={e => setSkillName(e.target.value)}
              placeholder="e.g. Flutter, Public Speaking, React.js, Video Editing..."
              className="w-full px-3 py-2 rounded-lg border text-xs outline-none"
              style={{
                backgroundColor: 'var(--color-input)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-primary-text)'
              }}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Proficiency Level</label>
              <select
                value={level}
                onChange={e => setLevel(e.target.value as SkillLevel)}
                className="w-full px-3 py-2 rounded-lg border text-xs outline-none"
                style={{
                  backgroundColor: 'var(--color-input)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-primary-text)'
                }}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border text-xs outline-none"
                style={{
                  backgroundColor: 'var(--color-input)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-primary-text)'
                }}
              >
                {SKILL_CATEGORIES.filter(c => c !== 'All Skills').map(cat => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-3 border-t flex items-center justify-end gap-2.5" style={{ borderColor: 'var(--color-border-subtle)' }}>
            <button
              type="button"
              onClick={() => setIsAddSkillModalOpen(null)}
              className="px-4 py-2 rounded-lg text-xs font-medium border text-slate-700 dark:text-slate-300 hover:bg-slate-100"
              style={{ borderColor: 'var(--color-border)' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg text-xs font-semibold text-white shadow-xs"
              style={{ backgroundColor: 'var(--color-teal)' }}
            >
              Save Skill
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
