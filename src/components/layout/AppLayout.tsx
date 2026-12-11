import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../navigation/Sidebar';
import { Header } from './Header';
import { SwapDetailsModal } from '../modals/SwapDetailsModal';
import { RequestToLearnModal } from '../modals/RequestToLearnModal';
import { StudentProfileModal } from '../modals/StudentProfileModal';
import { RescheduleModal } from '../modals/RescheduleModal';
import { FeedbackModal } from '../modals/FeedbackModal';
import { EditProfileModal } from '../modals/EditProfileModal';
import { AddSkillModal } from '../modals/AddSkillModal';
import { LogoutModal } from '../modals/LogoutModal';

export const AppLayout: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div
      className="min-h-screen flex flex-col lg:flex-row transition-colors"
      style={{
        backgroundColor: 'var(--color-main-bg)',
        color: 'var(--color-primary-text)'
      }}
    >
      {/* Left Sidebar (Desktop Fixed, Mobile Drawer) */}
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Area (Full remaining width - No right sidebar!) */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0 min-h-screen">
        <Header onOpenMobileMenu={() => setMobileMenuOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>

      {/* Shared Functional Modals */}
      <SwapDetailsModal />
      <RequestToLearnModal />
      <StudentProfileModal />
      <RescheduleModal />
      <FeedbackModal />
      <EditProfileModal />
      <AddSkillModal />
      <LogoutModal />
    </div>
  );
};
