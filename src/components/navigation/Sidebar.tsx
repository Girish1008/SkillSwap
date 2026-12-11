import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Compass,
  ArrowLeftRight,
  Inbox,
  Calendar,
  User,
  Moon,
  Sun,
  Settings,
  LogOut,
  X,
  Layers,
  UserPlus
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useApp } from '../../context/AppContext';

interface SidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onCloseMobile }) => {
  const { theme, toggleTheme } = useTheme();
  const { setIsLogoutModalOpen } = useApp();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Discover Skills', path: '/discover', icon: Compass },
    { name: 'Skill Swaps', path: '/skill-swaps', icon: ArrowLeftRight },
    { name: 'Requests', path: '/requests', icon: Inbox },
    { name: 'My Sessions', path: '/sessions', icon: Calendar },
    { name: 'My Profile', path: '/profile', icon: User },
  ];

  const sidebarContent = (
    <div
      className="flex flex-col h-full select-none"
      style={{
        backgroundColor: 'var(--color-sidebar-bg)',
        borderRight: '1px solid var(--color-border)',
        color: 'var(--color-primary-text)'
      }}
    >
      {/* 1. SkillSwap Logo and Brand Name */}
      <div className="flex items-center justify-between h-16 px-6 border-b" style={{ borderColor: 'var(--color-border-subtle)' }}>
        <NavLink
          to="/"
          onClick={onCloseMobile}
          className="flex items-center gap-3 no-underline group"
        >
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-white shadow-sm transition-transform group-hover:scale-105"
            style={{ backgroundColor: 'var(--color-teal)' }}
          >
            <Layers className="w-5 h-5 text-white stroke-[2.2]" />
          </div>
          <div className="flex flex-col">
            <span
              className="text-lg font-bold tracking-tight"
              style={{ color: 'var(--color-primary-text)' }}
            >
              SkillSwap
            </span>
          </div>
        </NavLink>
        {mobileOpen && (
          <button
            onClick={onCloseMobile}
            className="p-1.5 rounded-md lg:hidden text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            aria-label="Close navigation"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Main Navigation Items (2 - 7) */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(item => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onCloseMobile}
              end={item.path === '/'}
              className={({ isActive }) => {
                const baseClass =
                  'relative flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors group';
                return isActive
                  ? `${baseClass} font-semibold text-teal-600 dark:text-teal-300`
                  : `${baseClass} text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800/50`;
              }}
              style={({ isActive }) =>
                isActive
                  ? {
                      backgroundColor: 'var(--color-teal-light)',
                      color: 'var(--color-teal-contrast)'
                    }
                  : {}
              }
            >
              {({ isActive }) => (
                <>
                  {/* Slim teal indicator along the left edge for active item */}
                  {isActive && (
                    <span
                      className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-md"
                      style={{ backgroundColor: 'var(--color-teal)' }}
                    />
                  )}
                  <Icon
                    className={`w-5 h-5 shrink-0 transition-colors ${
                      isActive ? 'stroke-[2.2]' : 'stroke-[1.8]'
                    }`}
                    style={isActive ? { color: 'var(--color-teal-contrast)' } : undefined}
                  />
                  <span>{item.name}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Quick Register New Account */}
      <div className="px-3 pb-3">
        <NavLink
          to="/register"
          onClick={onCloseMobile}
          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 hover:bg-teal-100 dark:hover:bg-teal-900/40 transition-colors shadow-2xs"
        >
          <UserPlus className="w-4 h-4 shrink-0 text-teal-600 dark:text-teal-400" />
          <span>Register Skill Profile</span>
        </NavLink>
      </div>

      {/* 8. Divider */}
      <div className="px-4">
        <div className="h-px w-full" style={{ backgroundColor: 'var(--color-border)' }} />
      </div>

      {/* Bottom section: 9. Dark Mode toggle, 10. Settings, 11. Logout */}
      <div className="p-3 space-y-1">
        {/* 9. Dark Mode toggle */}
        <button
          onClick={toggleTheme}
          type="button"
          className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800/50"
          aria-label="Toggle theme"
        >
          <div className="flex items-center gap-3">
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 stroke-[1.8] text-amber-400" />
            ) : (
              <Moon className="w-5 h-5 stroke-[1.8] text-slate-600" />
            )}
            <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </div>
          <div
            className="w-8 h-4.5 rounded-full p-0.5 transition-colors relative flex items-center"
            style={{
              backgroundColor: theme === 'dark' ? 'var(--color-teal)' : '#cbd5e1'
            }}
          >
            <div
              className={`w-3.5 h-3.5 rounded-full bg-white shadow-xs transition-transform transform ${
                theme === 'dark' ? 'translate-x-3.5' : 'translate-x-0'
              }`}
            />
          </div>
        </button>

        {/* 10. Settings */}
        <NavLink
          to="/settings"
          onClick={onCloseMobile}
          className={({ isActive }) => {
            const baseClass =
              'relative flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors';
            return isActive
              ? `${baseClass} font-semibold text-teal-600 dark:text-teal-300`
              : `${baseClass} text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800/50`;
          }}
          style={({ isActive }) =>
            isActive
              ? {
                  backgroundColor: 'var(--color-teal-light)',
                  color: 'var(--color-teal-contrast)'
                }
              : {}
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <span
                  className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-md"
                  style={{ backgroundColor: 'var(--color-teal)' }}
                />
              )}
              <Settings
                className={`w-5 h-5 shrink-0 ${isActive ? 'stroke-[2.2]' : 'stroke-[1.8]'}`}
                style={isActive ? { color: 'var(--color-teal-contrast)' } : undefined}
              />
              <span>Settings</span>
            </>
          )}
        </NavLink>

        {/* 11. Logout */}
        <button
          onClick={() => {
            if (onCloseMobile) onCloseMobile();
            setIsLogoutModalOpen(true);
          }}
          type="button"
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors text-rose-600 dark:text-rose-400 hover:bg-rose-50/70 dark:hover:bg-rose-950/20"
        >
          <LogOut className="w-5 h-5 shrink-0 stroke-[1.8]" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Left Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 fixed inset-y-0 left-0 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Backdrop & Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden transition-opacity"
          onClick={onCloseMobile}
        />
      )}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-200 ease-in-out lg:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </div>
    </>
  );
};
