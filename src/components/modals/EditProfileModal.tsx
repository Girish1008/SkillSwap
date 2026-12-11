import React, { useState } from 'react';
import { X, UserCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const EditProfileModal: React.FC = () => {
  const { currentStudent, updateProfile, isEditProfileModalOpen, setIsEditProfileModalOpen } = useApp();

  const [name, setName] = useState(currentStudent.name);
  const [college, setCollege] = useState(currentStudent.college);
  const [department, setDepartment] = useState(currentStudent.department);
  const [year, setYear] = useState(currentStudent.year);
  const [city, setCity] = useState(currentStudent.city);
  const [bio, setBio] = useState(currentStudent.bio);
  const [preferredMode, setPreferredMode] = useState(currentStudent.preferredMode);
  const [availability, setAvailability] = useState(currentStudent.availability);

  if (!isEditProfileModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name,
      college,
      department,
      year,
      city,
      bio,
      preferredMode,
      availability
    });
    setIsEditProfileModalOpen(false);
  };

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
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: 'var(--color-border-subtle)' }}>
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            <h3 className="font-semibold text-base">Edit My Profile</h3>
          </div>
          <button
            onClick={() => setIsEditProfileModalOpen(false)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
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
              <label className="block text-xs font-semibold mb-1">College</label>
              <input
                type="text"
                value={college}
                onChange={e => setCollege(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border text-xs outline-none"
                style={{
                  backgroundColor: 'var(--color-input)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-primary-text)'
                }}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Department</label>
              <input
                type="text"
                value={department}
                onChange={e => setDepartment(e.target.value)}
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
              <label className="block text-xs font-semibold mb-1">Year of Study</label>
              <select
                value={year}
                onChange={e => setYear(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border text-xs outline-none"
                style={{
                  backgroundColor: 'var(--color-input)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-primary-text)'
                }}
              >
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
                <option value="Postgraduate">Postgraduate</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">City</label>
              <input
                type="text"
                value={city}
                onChange={e => setCity(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border text-xs outline-none"
                style={{
                  backgroundColor: 'var(--color-input)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-primary-text)'
                }}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">Bio / Headline</label>
            <textarea
              rows={3}
              value={bio}
              onChange={e => setBio(e.target.value)}
              className="w-full p-2.5 rounded-lg border text-xs outline-none"
              style={{
                backgroundColor: 'var(--color-input)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-primary-text)'
              }}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Preferred Mode</label>
              <select
                value={preferredMode}
                onChange={e => setPreferredMode(e.target.value as any)}
                className="w-full px-3 py-2 rounded-lg border text-xs outline-none"
                style={{
                  backgroundColor: 'var(--color-input)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-primary-text)'
                }}
              >
                <option value="Both">Both Online & Offline</option>
                <option value="Online">Online Only</option>
                <option value="Offline">Offline Campus Meetups Only</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Availability</label>
              <input
                type="text"
                value={availability}
                onChange={e => setAvailability(e.target.value)}
                placeholder="e.g. Weekends & evenings after 5 PM"
                className="w-full px-3 py-2 rounded-lg border text-xs outline-none"
                style={{
                  backgroundColor: 'var(--color-input)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-primary-text)'
                }}
                required
              />
            </div>
          </div>

          <div className="pt-3 border-t flex items-center justify-end gap-2.5" style={{ borderColor: 'var(--color-border-subtle)' }}>
            <button
              type="button"
              onClick={() => setIsEditProfileModalOpen(false)}
              className="px-4 py-2 rounded-lg text-xs font-medium border text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              style={{ borderColor: 'var(--color-border)' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg text-xs font-semibold text-white shadow-xs"
              style={{ backgroundColor: 'var(--color-teal)' }}
            >
              Save Profile Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
