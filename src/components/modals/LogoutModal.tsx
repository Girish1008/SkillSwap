import React from 'react';
import { LogOut, RotateCcw, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

export const LogoutModal: React.FC = () => {
  const navigate = useNavigate();
  const { isLogoutModalOpen, setIsLogoutModalOpen, resetDemoData, logoutUser } = useApp();

  if (!isLogoutModalOpen) return null;

  const handleGoToLogin = () => {
    logoutUser();
    setIsLogoutModalOpen(false);
    navigate('/login');
  };

  const handleResetDemo = () => {
    resetDemoData();
    setIsLogoutModalOpen(false);
    navigate('/');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div
        className="relative w-full max-w-sm rounded-2xl border shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        style={{
          backgroundColor: 'var(--color-card-bg)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-primary-text)'
        }}
      >
        <div className="p-6 text-center">
          <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 flex items-center justify-center mx-auto mb-3">
            <LogOut className="w-6 h-6 stroke-[2]" />
          </div>

          <h3 className="font-bold text-base mb-1">Sign Out or Switch Account</h3>
          <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto mb-5">
            Choose whether to sign in with another student profile or reset back to the default demo state.
          </p>

          <div className="space-y-2">
            <button
              type="button"
              onClick={handleGoToLogin}
              className="w-full py-2.5 px-3 rounded-xl text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 transition-colors flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span>Go to Sign In / Switch Account</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsLogoutModalOpen(false);
                navigate('/register');
              }}
              className="w-full py-2.5 px-3 rounded-xl text-xs font-semibold border text-teal-700 dark:text-teal-300 border-teal-300 dark:border-teal-800 bg-teal-50/50 dark:bg-teal-950/30 hover:bg-teal-100/50 transition-colors flex items-center justify-center gap-2"
            >
              <UserPlus className="w-4 h-4" />
              <span>Register New Student Account</span>
            </button>

            <button
              type="button"
              onClick={handleResetDemo}
              className="w-full py-2 px-3 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset to Default Demo State</span>
            </button>

            <button
              type="button"
              onClick={() => setIsLogoutModalOpen(false)}
              className="w-full py-2 px-3 rounded-xl text-xs font-medium text-slate-500 hover:text-slate-700"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
