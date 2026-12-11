import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Layers,
  LogIn,
  UserPlus,
  Sparkles,
  ArrowRight,
  Eye,
  EyeOff
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CURRENT_STUDENT } from '../data/mockStudents';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { loginUser, accounts } = useApp();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const success = loginUser(email.trim(), password);
    if (success) {
      navigate('/');
    } else {
      setError('No student account found with this email. Please check your spelling or register a new account.');
    }
  };

  const handleDemoLogin = () => {
    loginUser(CURRENT_STUDENT.email);
    navigate('/');
  };

  const handleQuickAccountLogin = (accountEmail: string) => {
    loginUser(accountEmail);
    navigate('/');
  };

  return (
    <div
      className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 flex flex-col justify-between transition-colors"
      style={{
        backgroundColor: 'var(--color-main-bg)',
        color: 'var(--color-primary-text)'
      }}
    >
      <div className="max-w-md w-full mx-auto space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-white shadow-sm transition-transform group-hover:scale-105"
              style={{ backgroundColor: 'var(--color-teal)' }}
            >
              <Layers className="w-6 h-6 text-white stroke-[2.2]" />
            </div>
            <div className="text-left">
              <span className="text-2xl font-bold tracking-tight block">SkillSwap</span>
              <span className="text-xs text-slate-500 font-medium">Student Knowledge Exchange</span>
            </div>
          </Link>
          <h1 className="text-lg font-bold tracking-tight pt-2">Welcome Back!</h1>
          <p className="text-xs text-slate-500">Sign in to manage your skill swaps, requests, and sessions.</p>
        </div>

        {/* Error notification */}
        {error && (
          <div className="p-3.5 rounded-xl border border-rose-300 bg-rose-50 dark:border-rose-900/60 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 text-xs flex items-center justify-between">
            <span>{error}</span>
            <button onClick={() => setError(null)} className="font-bold text-rose-500">
              ✕
            </button>
          </div>
        )}

        {/* Main Login Card */}
        <div
          className="rounded-2xl border p-6 sm:p-7 space-y-5 shadow-xs"
          style={{
            backgroundColor: 'var(--color-card-bg)',
            borderColor: 'var(--color-border)'
          }}
        >
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="e.g. arun.k@ceg.annauniv.edu"
                className="w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none focus:ring-1 focus:ring-teal-500"
                style={{
                  backgroundColor: 'var(--color-input)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-primary-text)'
                }}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold">Password</label>
                <span className="text-[11px] text-teal-600 dark:text-teal-400 cursor-pointer hover:underline">
                  Forgot?
                </span>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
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

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-2 shadow-sm hover:opacity-95 transition-all"
              style={{ backgroundColor: 'var(--color-teal)' }}
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In to Account</span>
            </button>
          </form>

          {/* Quick Demo Login Option */}
          <div className="pt-2 border-t space-y-3" style={{ borderColor: 'var(--color-border-subtle)' }}>
            <span className="block text-center text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Or Instant Demo Access
            </span>

            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Log In as Demo Student (Arun K.)</span>
            </button>
          </div>

          {/* Previous accounts stored locally */}
          {accounts.length > 1 && (
            <div className="pt-2 border-t space-y-2" style={{ borderColor: 'var(--color-border-subtle)' }}>
              <span className="block text-[11px] font-semibold text-slate-500">
                Registered profiles on this device:
              </span>
              <div className="space-y-1.5 max-h-36 overflow-y-auto">
                {accounts.map(acc => (
                  <button
                    key={acc.email}
                    type="button"
                    onClick={() => handleQuickAccountLogin(acc.email)}
                    className="w-full p-2 rounded-lg text-left text-xs border flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                    style={{ borderColor: 'var(--color-border)' }}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <img
                        src={acc.profile.avatar}
                        alt={acc.profile.name}
                        className="w-6 h-6 rounded-full object-cover shrink-0"
                      />
                      <div className="truncate">
                        <span className="font-semibold block truncate text-slate-900 dark:text-slate-100">
                          {acc.profile.name}
                        </span>
                        <span className="text-[10px] text-slate-500 truncate block">{acc.email}</span>
                      </div>
                    </div>
                    <span className="text-[10px] text-teal-600 dark:text-teal-400 font-medium shrink-0 ml-2">
                      Sign in →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Call to Register */}
        <div
          className="rounded-2xl border p-5 text-center shadow-xs space-y-3"
          style={{
            backgroundColor: 'var(--color-card-bg)',
            borderColor: 'var(--color-border)'
          }}
        >
          <div>
            <h3 className="font-bold text-sm">New to SkillSwap?</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Create a free student profile, list the skills you know, and find peers to learn from.
            </p>
          </div>

          <Link
            to="/register"
            className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-teal-700 dark:text-teal-300 border border-teal-300 dark:border-teal-700 bg-teal-50/60 dark:bg-teal-950/30 flex items-center justify-center gap-2 hover:bg-teal-100/60 dark:hover:bg-teal-900/40 transition-colors"
          >
            <UserPlus className="w-4 h-4" />
            <span>Register New Student Account</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <footer className="mt-8 text-center text-xs text-slate-400">
        SkillSwap © 2026 • Verified peer-to-peer student network.
      </footer>
    </div>
  );
};
