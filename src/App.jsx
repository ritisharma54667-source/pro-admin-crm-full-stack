/**
 * FILE: src/App.jsx
 * PHASE 7: Settings route added — all 7 phases complete
 */
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { useUIStore }   from '@/store/uiStore';

import { LoginPage }     from '@/pages/LoginPage';
import { RegisterPage }  from '@/pages/RegisterPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { LeadsPage }     from '@/pages/LeadsPage';
import { PipelinePage }  from '@/pages/PipelinePage';
import { TasksPage }     from '@/pages/TasksPage';
import { AnalyticsPage } from '@/pages/AnalyticsPage';
import { SettingsPage }  from '@/pages/SettingsPage';

import { ROUTES } from '@/utils/constants';

function Protected({ children }) {
  const { isAuthenticated, isLoading } = useAuthStore();
  if (isLoading) return (
    <div className="min-h-screen bg-slate-base flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-slate-border border-t-blue-accent rounded-full animate-spin" />
    </div>
  );
  if (!isAuthenticated) return <Navigate to={ROUTES.LOGIN} replace />;
  return children;
}

function App() {
  const { initializeAuth } = useAuthStore();
  const { initializeUI }   = useUIStore();
  useEffect(() => { initializeAuth(); initializeUI(); }, []);

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path={ROUTES.LOGIN}     element={<LoginPage />} />
        <Route path={ROUTES.REGISTER}  element={<RegisterPage />} />
        <Route path={ROUTES.DASHBOARD} element={<Protected><DashboardPage /></Protected>} />
        <Route path={ROUTES.LEADS}     element={<Protected><LeadsPage /></Protected>} />
        <Route path={ROUTES.PIPELINE}  element={<Protected><PipelinePage /></Protected>} />
        <Route path={ROUTES.TASKS}     element={<Protected><TasksPage /></Protected>} />
        <Route path={ROUTES.ANALYTICS} element={<Protected><AnalyticsPage /></Protected>} />
        <Route path={ROUTES.SETTINGS}  element={<Protected><SettingsPage /></Protected>} />
        <Route path="*" element={<Navigate to={ROUTES.LOGIN} replace />} />
      </Routes>
    </Router>
  );
}

export default App;
