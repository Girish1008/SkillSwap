import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Layers,
  User,
  Sparkles,
  BookOpen,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Plus,
  Trash2,
  Eye,
  EyeOff
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SKILL_CATEGORIES, TN_COLLEGES, POPULAR_SKILLS } from '../data/mockSkills';
import type { SkillItem, SkillLevel, TeachingMode } from '../types';

const AVATAR_OPTIONS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250'
];

export const Register: React.FC = () => {
  const navigate = useNavigate();
  const { registerUser } = useApp();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Step 1: Personal & College info
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [college, setCollege] = useState(TN_COLLEGES[1]);
  const [customCollege, setCustomCollege] = useState('');
  const [department, setDepartment] = useState('Computer Science and Engineering');
  const [year, setYear] = useState('3rd Year');
  const [city, setCity] = useState('Chennai');
  const [avatar, setAvatar] = useState(AVATAR_OPTIONS[0]);

  // Step 2: Skills to Teach
  const [skillsTeach, setSkillsTeach] = useState<SkillItem[]>([]);
  const [teachName, setTeachName] = useState('');
  const [teachLevel, setTeachLevel] = useState<SkillLevel>('Intermediate');
  const [teachCategory, setTeachCategory] = useState(SKILL_CATEGORIES[1]);

  // Step 3: Skills to Learn
  const [skillsLearn, setSkillsLearn] = useState<SkillItem[]>([]);
  const [learnName, setLearnName] = useState('');
  const [learnLevel, setLearnLevel] = useState<SkillLevel>('Beginner');
  const [learnCategory, setLearnCategory] = useState(SKILL_CATEGORIES[2]);

  // Step 4: Preferences & Bio
  const [preferredMode, setPreferredMode] = useState<TeachingMode>('Both');
  const [availability, setAvailability] = useState('Weekends & Weekday evenings (after 5 PM)');
  const [bio, setBio] = useState('');

  // Validation errors
  const [error, setError] = useState<string | null>(null);

  const finalCollegeName = college === 'Other' && customCollege.trim() ? customCollege.trim() : college;

  // Handlers for Step 2
  const handleAddTeachSkill = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!teachName.trim()) return;

    const exists = skillsTeach.some(s => s.name.toLowerCase() === teachName.trim().toLowerCase());
    if (exists) {
      setError(`"${teachName.trim()}" is already added to your teaching list.`);
      return;
    }

    const newSkill: SkillItem = {
      id: `teach-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      name: teachName.trim(),
      level: teachLevel,
      category: teachCategory
    };

    setSkillsTeach(prev => [...prev, newSkill]);
    setTeachName('');
    setError(null);
  };

  const handleQuickAddTeach = (skillName: string) => {
    if (skillsTeach.some(s => s.name.toLowerCase() === skillName.toLowerCase())) return;
    const newSkill: SkillItem = {
      id: `teach-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      name: skillName,
      level: 'Intermediate',
      category: teachCategory || 'Programming & Tech'
    };
    setSkillsTeach(prev => [...prev, newSkill]);
    setError(null);
  };

  const handleRemoveTeach = (id: string) => {
    setSkillsTeach(prev => prev.filter(s => s.id !== id));
  };

  // Handlers for Step 3
  const handleAddLearnSkill = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!learnName.trim()) return;

    const exists = skillsLearn.some(s => s.name.toLowerCase() === learnName.trim().toLowerCase());
    if (exists) {
      setError(`"${learnName.trim()}" is already in your learning wishlist.`);
      return;
    }

    const newSkill: SkillItem = {
      id: `learn-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      name: learnName.trim(),
      level: learnLevel,
      category: learnCategory
    };

    setSkillsLearn(prev => [...prev, newSkill]);
    setLearnName('');
    setError(null);
  };

  const handleQuickAddLearn = (skillName: string) => {
    if (skillsLearn.some(s => s.name.toLowerCase() === skillName.toLowerCase())) return;
    const newSkill: SkillItem = {
      id: `learn-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      name: skillName,
      level: 'Beginner',
      category: learnCategory || 'Design & Creative'
    };
    setSkillsLearn(prev => [...prev, newSkill]);
    setError(null);
  };

  const handleRemoveLearn = (id: string) => {
    setSkillsLearn(prev => prev.filter(s => s.id !== id));
  };

  // Navigation between steps with validation
  const handleNextFromStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please provide a valid college or personal email address.');
      return;
    }
    if (!password || password.length < 4) {
      setError('Please enter a password with at least 4 characters.');
      return;
    }
    setError(null);
    setStep(2);
  };

  const handleNextFromStep2 = () => {
    if (skillsTeach.length === 0) {
      setError('Please add at least 1 skill you know and can share with others.');
      return;
    }
    setError(null);
    setStep(3);
  };

  const handleNextFromStep3 = () => {
    if (skillsLearn.length === 0) {
      setError('Please add at least 1 skill you want to learn from student peers.');
      return;
    }
    setError(null);
    setStep(4);
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    registerUser(
      {
        name: name.trim(),
        email: email.trim(),
        college: finalCollegeName,
        department: department.trim() || 'General Studies',
        year,
        city: city.trim() || 'Chennai',
        avatar,
        bio: bio.trim() || `Student at ${finalCollegeName}. Passionate about skill sharing and collaborative peer learning.`,
        preferredMode,
        availability: availability.trim() || 'Flexible schedule',
        skillsTeach,
        skillsLearn
      },
      password
    );

    // Redirect to home/dashboard
    navigate('/');
  };

  return (
    <div
      className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 flex flex-col justify-between transition-colors"
      style={{
        backgroundColor: 'var(--color-main-bg)',
        color: 'var(--color-primary-text)'
      }}
    >
      <div className="max-w-3xl w-full mx-auto space-y-8">
        {/* Brand Header */}
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white shadow-sm transition-transform group-hover:scale-105"
              style={{ backgroundColor: 'var(--color-teal)' }}
            >
              <Layers className="w-5 h-5 text-white stroke-[2.2]" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight block">SkillSwap</span>
              <span className="text-xs text-slate-500 font-medium">Peer-to-Peer Student Exchange</span>
            </div>
          </Link>

          <div className="text-xs">
            <span className="text-slate-500">Already registered? </span>
            <Link to="/login" className="font-semibold text-teal-600 dark:text-teal-400 hover:underline">
              Log in
            </Link>
          </div>
        </div>

        {/* Multi-step Progress Bar */}
        <div
          className="rounded-2xl border p-4 sm:p-5 shadow-xs"
          style={{
            backgroundColor: 'var(--color-card-bg)',
            borderColor: 'var(--color-border)'
          }}
        >
          <div className="grid grid-cols-4 gap-2 text-center text-xs">
            {[
              { num: 1, label: 'Profile' },
              { num: 2, label: 'Skills I Know' },
              { num: 3, label: 'Skills I Want' },
              { num: 4, label: 'Review & Launch' }
            ].map(item => {
              const isCurrent = step === item.num;
              const isCompleted = step > item.num;
              return (
                <div key={item.num} className="flex flex-col items-center gap-1.5">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                      isCurrent
                        ? 'bg-teal-600 text-white ring-4 ring-teal-500/20'
                        : isCompleted
                        ? 'bg-emerald-500 text-white'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="w-4 h-4 stroke-[2.5]" /> : item.num}
                  </div>
                  <span
                    className={`hidden sm:inline font-medium text-[11px] ${
                      isCurrent
                        ? 'text-teal-600 dark:text-teal-400 font-semibold'
                        : isCompleted
                        ? 'text-slate-700 dark:text-slate-300'
                        : 'text-slate-400'
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full mt-4 overflow-hidden">
            <div
              className="bg-teal-600 h-full transition-all duration-300 ease-out"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        </div>

        {/* Error notification */}
        {error && (
          <div className="p-3.5 rounded-xl border border-rose-300 bg-rose-50 dark:border-rose-900/60 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 text-xs flex items-center justify-between">
            <span>{error}</span>
            <button
              onClick={() => setError(null)}
              className="font-bold ml-2 text-rose-500 hover:text-rose-700"
            >
              ✕
            </button>
          </div>
        )}

        {/* STEP 1: Account & Academic Details */}
        {step === 1 && (
          <form
            onSubmit={handleNextFromStep1}
            className="rounded-2xl border p-6 sm:p-8 space-y-6 shadow-xs animate-in fade-in zoom-in-98 duration-150"
            style={{
              backgroundColor: 'var(--color-card-bg)',
              borderColor: 'var(--color-border)'
            }}
          >
            <div>
              <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <User className="w-5 h-5 text-teal-600" />
                <span>Create Your Student Account</span>
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Enter your academic details so peers from your college and city can connect with you.
              </p>
            </div>

            {/* Avatar Picker */}
            <div>
              <label className="block text-xs font-semibold mb-2">Choose an Avatar</label>
              <div className="flex items-center gap-3 flex-wrap">
                {AVATAR_OPTIONS.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setAvatar(imgUrl)}
                    className={`relative w-12 h-12 rounded-full overflow-hidden border-2 transition-transform hover:scale-105 ${
                      avatar === imgUrl ? 'ring-2 ring-teal-500 ring-offset-2 border-teal-500 scale-105' : 'border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    <img src={imgUrl} alt={`Avatar option ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Arun Kumar, Priya Sundar"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none focus:ring-1 focus:ring-teal-500"
                  style={{
                    backgroundColor: 'var(--color-input)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-primary-text)'
                  }}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">College Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. arun.k@ceg.annauniv.edu"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none focus:ring-1 focus:ring-teal-500"
                  style={{
                    backgroundColor: 'var(--color-input)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-primary-text)'
                  }}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold mb-1">Password *</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Create a password (min. 4 characters)"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border text-xs outline-none focus:ring-1 focus:ring-teal-500"
                    style={{
                      backgroundColor: 'var(--color-input)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-primary-text)'
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(p => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">College / University *</label>
                <select
                  value={college}
                  onChange={e => setCollege(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none focus:ring-1 focus:ring-teal-500"
                  style={{
                    backgroundColor: 'var(--color-input)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-primary-text)'
                  }}
                >
                  {TN_COLLEGES.filter(c => c !== 'All Colleges').map(c => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                  <option value="Other">Other (Enter custom college)</option>
                </select>
              </div>

              {college === 'Other' && (
                <div>
                  <label className="block text-xs font-semibold mb-1">Custom College Name</label>
                  <input
                    type="text"
                    placeholder="e.g. SRM Institute, Chennai"
                    value={customCollege}
                    onChange={e => setCustomCollege(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none focus:ring-1 focus:ring-teal-500"
                    style={{
                      backgroundColor: 'var(--color-input)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-primary-text)'
                    }}
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold mb-1">Department / Branch</label>
                <input
                  type="text"
                  placeholder="e.g. Computer Science, Mechanical, Media..."
                  value={department}
                  onChange={e => setDepartment(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none focus:ring-1 focus:ring-teal-500"
                  style={{
                    backgroundColor: 'var(--color-input)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-primary-text)'
                  }}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Year of Study</label>
                <select
                  value={year}
                  onChange={e => setYear(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none focus:ring-1 focus:ring-teal-500"
                  style={{
                    backgroundColor: 'var(--color-input)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-primary-text)'
                  }}
                >
                  <option value="1st Year">1st Year (Freshman)</option>
                  <option value="2nd Year">2nd Year (Sophomore)</option>
                  <option value="3rd Year">3rd Year (Pre-final)</option>
                  <option value="4th Year">4th Year (Final Year)</option>
                  <option value="Postgraduate">Postgraduate / Masters</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Campus City</label>
                <input
                  type="text"
                  placeholder="e.g. Chennai, Coimbatore, Madurai"
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none focus:ring-1 focus:ring-teal-500"
                  style={{
                    backgroundColor: 'var(--color-input)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-primary-text)'
                  }}
                />
              </div>
            </div>

            <div className="pt-4 border-t flex justify-end" style={{ borderColor: 'var(--color-border-subtle)' }}>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl text-xs font-semibold text-white flex items-center gap-2 shadow-sm hover:opacity-95 transition-opacity"
                style={{ backgroundColor: 'var(--color-teal)' }}
              >
                <span>Continue to Skills I Know</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: Skills He Knows / Can Teach */}
        {step === 2 && (
          <div
            className="rounded-2xl border p-6 sm:p-8 space-y-6 shadow-xs animate-in fade-in zoom-in-98 duration-150"
            style={{
              backgroundColor: 'var(--color-card-bg)',
              borderColor: 'var(--color-border)'
            }}
          >
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300 text-[11px] font-semibold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Skills Offered</span>
              </div>
              <h2 className="text-xl font-bold tracking-tight">What skills can you teach or share?</h2>
              <p className="text-xs text-slate-500 mt-1">
                Enter skills you are confident in helping other students learn. Add at least one skill.
              </p>
            </div>

            {/* Quick Add Suggestions */}
            <div>
              <span className="block text-[11px] font-semibold text-slate-500 mb-2">
                Popular skills students love teaching (click to add):
              </span>
              <div className="flex flex-wrap gap-1.5">
                {POPULAR_SKILLS.slice(0, 10).map(skill => {
                  const alreadyAdded = skillsTeach.some(s => s.name.toLowerCase() === skill.toLowerCase());
                  return (
                    <button
                      key={skill}
                      type="button"
                      disabled={alreadyAdded}
                      onClick={() => handleQuickAddTeach(skill)}
                      className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors flex items-center gap-1.5 ${
                        alreadyAdded
                          ? 'opacity-40 border-slate-200 cursor-not-allowed bg-slate-100 dark:bg-slate-800'
                          : 'border-slate-300 dark:border-slate-700 hover:border-teal-500 hover:text-teal-600 dark:hover:text-teal-400'
                      }`}
                    >
                      <Plus className="w-3 h-3" />
                      <span>{skill}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Manual Skill Input Form */}
            <div
              className="p-4 rounded-xl border space-y-3"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)'
              }}
            >
              <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Add a Custom Skill
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-1">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">Skill Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Python, Video Editing, Spoken German..."
                    value={teachName}
                    onChange={e => setTeachName(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddTeachSkill();
                      }
                    }}
                    className="w-full px-3 py-2 rounded-lg border text-xs outline-none"
                    style={{
                      backgroundColor: 'var(--color-input)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-primary-text)'
                    }}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">Your Proficiency</label>
                  <select
                    value={teachLevel}
                    onChange={e => setTeachLevel(e.target.value as SkillLevel)}
                    className="w-full px-3 py-2 rounded-lg border text-xs outline-none"
                    style={{
                      backgroundColor: 'var(--color-input)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-primary-text)'
                    }}
                  >
                    <option value="Beginner">Beginner (Comfortable)</option>
                    <option value="Intermediate">Intermediate (Experienced)</option>
                    <option value="Advanced">Advanced (Expert)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">Category</label>
                  <select
                    value={teachCategory}
                    onChange={e => setTeachCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border text-xs outline-none"
                    style={{
                      backgroundColor: 'var(--color-input)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-primary-text)'
                    }}
                  >
                    {SKILL_CATEGORIES.filter(c => c !== 'All Skills').map(c => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => handleAddTeachSkill()}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-white flex items-center gap-1.5 shadow-xs"
                  style={{ backgroundColor: 'var(--color-teal)' }}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Skill to Profile</span>
                </button>
              </div>
            </div>

            {/* List of Added Skills to Teach */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Skills you can teach ({skillsTeach.length})
                </span>
                {skillsTeach.length === 0 && (
                  <span className="text-[11px] text-rose-500 font-medium">At least 1 required</span>
                )}
              </div>

              {skillsTeach.length === 0 ? (
                <div className="text-center py-8 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-500 text-xs">
                  No teaching skills added yet. Use the form above or pick from suggestions.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {skillsTeach.map(s => (
                    <div
                      key={s.id}
                      className="p-3 rounded-xl border flex items-center justify-between gap-3 shadow-2xs"
                      style={{
                        backgroundColor: 'var(--color-surface)',
                        borderColor: 'var(--color-border)'
                      }}
                    >
                      <div className="min-w-0">
                        <span className="font-semibold text-xs block truncate text-slate-900 dark:text-slate-100">
                          {s.name}
                        </span>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className="text-[10px] px-1.5 py-0.5 rounded font-medium bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
                            {s.level}
                          </span>
                          <span className="text-[10px] text-slate-500 truncate">{s.category}</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveTeach(s.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                        aria-label="Remove skill"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="pt-4 border-t flex justify-between items-center" style={{ borderColor: 'var(--color-border-subtle)' }}>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2.5 rounded-xl text-xs font-medium border text-slate-700 dark:text-slate-300 hover:bg-slate-100 flex items-center gap-1.5"
                style={{ borderColor: 'var(--color-border)' }}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                type="button"
                onClick={handleNextFromStep2}
                className="px-6 py-2.5 rounded-xl text-xs font-semibold text-white flex items-center gap-2 shadow-sm hover:opacity-95 transition-opacity"
                style={{ backgroundColor: 'var(--color-teal)' }}
              >
                <span>Continue to Skills I Want to Learn</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Skills He Wants to Learn */}
        {step === 3 && (
          <div
            className="rounded-2xl border p-6 sm:p-8 space-y-6 shadow-xs animate-in fade-in zoom-in-98 duration-150"
            style={{
              backgroundColor: 'var(--color-card-bg)',
              borderColor: 'var(--color-border)'
            }}
          >
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300 text-[11px] font-semibold mb-2">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Learning Wishlist</span>
              </div>
              <h2 className="text-xl font-bold tracking-tight">What skills do you want to learn?</h2>
              <p className="text-xs text-slate-500 mt-1">
                Tell us what skills you are eager to pick up. We’ll match you with students who teach them!
              </p>
            </div>

            {/* Quick Suggestions for Learning */}
            <div>
              <span className="block text-[11px] font-semibold text-slate-500 mb-2">
                Popular skills students want to learn:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {POPULAR_SKILLS.slice(1, 11).map(skill => {
                  const alreadyAdded = skillsLearn.some(s => s.name.toLowerCase() === skill.toLowerCase());
                  return (
                    <button
                      key={skill}
                      type="button"
                      disabled={alreadyAdded}
                      onClick={() => handleQuickAddLearn(skill)}
                      className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors flex items-center gap-1.5 ${
                        alreadyAdded
                          ? 'opacity-40 border-slate-200 cursor-not-allowed bg-slate-100 dark:bg-slate-800'
                          : 'border-slate-300 dark:border-slate-700 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400'
                      }`}
                    >
                      <Plus className="w-3 h-3" />
                      <span>{skill}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Manual Skill Input Form */}
            <div
              className="p-4 rounded-xl border space-y-3"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)'
              }}
            >
              <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Add a Learning Goal
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-1">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">Skill Name</label>
                  <input
                    type="text"
                    placeholder="e.g. UI/UX Design, Machine Learning, Figma..."
                    value={learnName}
                    onChange={e => setLearnName(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddLearnSkill();
                      }
                    }}
                    className="w-full px-3 py-2 rounded-lg border text-xs outline-none"
                    style={{
                      backgroundColor: 'var(--color-input)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-primary-text)'
                    }}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">Target Level</label>
                  <select
                    value={learnLevel}
                    onChange={e => setLearnLevel(e.target.value as SkillLevel)}
                    className="w-full px-3 py-2 rounded-lg border text-xs outline-none"
                    style={{
                      backgroundColor: 'var(--color-input)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-primary-text)'
                    }}
                  >
                    <option value="Beginner">Beginner (Start from Scratch)</option>
                    <option value="Intermediate">Intermediate (Level Up)</option>
                    <option value="Advanced">Advanced (Deep Dive)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">Category</label>
                  <select
                    value={learnCategory}
                    onChange={e => setLearnCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border text-xs outline-none"
                    style={{
                      backgroundColor: 'var(--color-input)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-primary-text)'
                    }}
                  >
                    {SKILL_CATEGORIES.filter(c => c !== 'All Skills').map(c => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => handleAddLearnSkill()}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-white flex items-center gap-1.5 shadow-xs bg-indigo-600 hover:bg-indigo-700"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add to Wishlist</span>
                </button>
              </div>
            </div>

            {/* List of Added Skills to Learn */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Skills you want to learn ({skillsLearn.length})
                </span>
                {skillsLearn.length === 0 && (
                  <span className="text-[11px] text-rose-500 font-medium">At least 1 required</span>
                )}
              </div>

              {skillsLearn.length === 0 ? (
                <div className="text-center py-8 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-500 text-xs">
                  No learning goals added yet. Use the form above or pick from suggestions.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {skillsLearn.map(s => (
                    <div
                      key={s.id}
                      className="p-3 rounded-xl border flex items-center justify-between gap-3 shadow-2xs"
                      style={{
                        backgroundColor: 'var(--color-surface)',
                        borderColor: 'var(--color-border)'
                      }}
                    >
                      <div className="min-w-0">
                        <span className="font-semibold text-xs block truncate text-slate-900 dark:text-slate-100">
                          {s.name}
                        </span>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className="text-[10px] px-1.5 py-0.5 rounded font-medium bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                            {s.level}
                          </span>
                          <span className="text-[10px] text-slate-500 truncate">{s.category}</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveLearn(s.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                        aria-label="Remove skill"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="pt-4 border-t flex justify-between items-center" style={{ borderColor: 'var(--color-border-subtle)' }}>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-4 py-2.5 rounded-xl text-xs font-medium border text-slate-700 dark:text-slate-300 hover:bg-slate-100 flex items-center gap-1.5"
                style={{ borderColor: 'var(--color-border)' }}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                type="button"
                onClick={handleNextFromStep3}
                className="px-6 py-2.5 rounded-xl text-xs font-semibold text-white flex items-center gap-2 shadow-sm hover:opacity-95 transition-opacity"
                style={{ backgroundColor: 'var(--color-teal)' }}
              >
                <span>Continue to Preferences & Review</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Teaching Preferences, Bio & Live Card Preview */}
        {step === 4 && (
          <form
            onSubmit={handleFinalSubmit}
            className="rounded-2xl border p-6 sm:p-8 space-y-6 shadow-xs animate-in fade-in zoom-in-98 duration-150"
            style={{
              backgroundColor: 'var(--color-card-bg)',
              borderColor: 'var(--color-border)'
            }}
          >
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 text-[11px] font-semibold mb-2">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Final Step</span>
              </div>
              <h2 className="text-xl font-bold tracking-tight">Preferences & Live Profile Review</h2>
              <p className="text-xs text-slate-500 mt-1">
                Customize your exchange format and preview how your profile card looks to other students.
              </p>
            </div>

            {/* Teaching Mode Choice */}
            <div>
              <label className="block text-xs font-semibold mb-2">Preferred Swap Mode *</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'Online' as const, label: 'Online', desc: 'Google Meet / Discord' },
                  { id: 'Offline' as const, label: 'Offline', desc: 'On-campus / Library' },
                  { id: 'Both' as const, label: 'Both', desc: 'Online & In-person' }
                ].map(mode => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setPreferredMode(mode.id)}
                    className={`p-3.5 rounded-xl border text-left transition-all ${
                      preferredMode === mode.id
                        ? 'border-teal-500 ring-2 ring-teal-500/20 bg-teal-50/40 dark:bg-teal-950/20'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                    style={{
                      borderColor: preferredMode === mode.id ? 'var(--color-teal)' : 'var(--color-border)'
                    }}
                  >
                    <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                      {mode.label}
                    </span>
                    <span className="block text-[11px] text-slate-500 mt-0.5">{mode.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div>
              <label className="block text-xs font-semibold mb-1">Your General Availability</label>
              <input
                type="text"
                placeholder="e.g. Weekends & Weekday evenings (after 5 PM)"
                value={availability}
                onChange={e => setAvailability(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none focus:ring-1 focus:ring-teal-500"
                style={{
                  backgroundColor: 'var(--color-input)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-primary-text)'
                }}
              />
            </div>

            {/* Bio */}
            <div>
              <label className="block text-xs font-semibold mb-1">About You / Short Bio</label>
              <textarea
                rows={3}
                placeholder="Tell fellow students about your interests, current coursework, or what excites you about skill swapping..."
                value={bio}
                onChange={e => setBio(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none focus:ring-1 focus:ring-teal-500 resize-none"
                style={{
                  backgroundColor: 'var(--color-input)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-primary-text)'
                }}
              />
            </div>

            {/* Live Student Profile Card Preview */}
            <div className="pt-2">
              <span className="block text-xs font-bold text-slate-500 mb-2">
                Live Preview of Your Student Card:
              </span>

              <div
                className="p-5 rounded-2xl border shadow-md space-y-4 max-w-lg mx-auto"
                style={{
                  backgroundColor: 'var(--color-card-bg)',
                  borderColor: 'var(--color-border)'
                }}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={avatar}
                    alt={name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-teal-500 shrink-0"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-sm text-slate-900 dark:text-slate-100">{name || 'Your Name'}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300 font-semibold">
                        Verified Student
                      </span>
                    </div>
                    <span className="text-xs text-slate-500 block">
                      {department} • {year}
                    </span>
                    <span className="text-xs text-slate-400 block truncate">
                      {finalCollegeName} • {city}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 italic line-clamp-2">
                  "{bio || 'Excited to start learning and mentoring fellow students on SkillSwap!'}"
                </p>

                {/* Skills Teach pill list */}
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    Teaches ({skillsTeach.length})
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {skillsTeach.map(s => (
                      <span
                        key={s.id}
                        className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300 border border-teal-200 dark:border-teal-800"
                      >
                        {s.name} ({s.level})
                      </span>
                    ))}
                  </div>
                </div>

                {/* Skills Learn pill list */}
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    Wants to Learn ({skillsLearn.length})
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {skillsLearn.map(s => (
                      <span
                        key={s.id}
                        className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t flex items-center justify-between text-[11px] text-slate-400" style={{ borderColor: 'var(--color-border-subtle)' }}>
                  <span>Mode: {preferredMode}</span>
                  <span>{availability}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t flex justify-between items-center" style={{ borderColor: 'var(--color-border-subtle)' }}>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-4 py-2.5 rounded-xl text-xs font-medium border text-slate-700 dark:text-slate-300 hover:bg-slate-100 flex items-center gap-1.5"
                style={{ borderColor: 'var(--color-border)' }}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                type="submit"
                className="px-8 py-3 rounded-xl text-xs font-bold text-white flex items-center gap-2 shadow-md hover:opacity-95 transition-all transform hover:scale-[1.01]"
                style={{ backgroundColor: 'var(--color-teal)' }}
              >
                <span>Complete Registration & Launch SkillSwap</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Footer note */}
      <footer className="mt-8 text-center text-xs text-slate-400">
        SkillSwap © 2026 • Verified peer-to-peer student network across Tamil Nadu & beyond.
      </footer>
    </div>
  );
};
