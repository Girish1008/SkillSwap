import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AppProvider } from './context/AppContext';
import { AppLayout } from './components/layout/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { DiscoverSkills } from './pages/DiscoverSkills';
import { SkillSwaps } from './pages/SkillSwaps';
import { Requests } from './pages/Requests';
import { Sessions } from './pages/Sessions';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';
import { Register } from './pages/Register';
import { Login } from './pages/Login';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<AppLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="discover" element={<DiscoverSkills />} />
              <Route path="skill-swaps" element={<SkillSwaps />} />
              <Route path="requests" element={<Requests />} />
              <Route path="sessions" element={<Sessions />} />
              <Route path="profile" element={<Profile />} />
              <Route path="settings" element={<Settings />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </ThemeProvider>
  );
};

export default App;
