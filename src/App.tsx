import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from './store/useStore';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Build from './pages/Build';
import Settings from './pages/Settings';
import Auth from './pages/Auth';
import AuthCallback from './pages/AuthCallback';
import NotFound from './pages/NotFound';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SessionProvider } from './components/auth/SessionProvider';
import AuthGuard from './components/auth/AuthGuard';

export default function App() {
  const { theme } = useStore();

  // Ensure theme class is mounted on the document element on mount
  React.useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <ErrorBoundary>
      <SessionProvider>
        <Router>
          <Routes>
            {/* Auth Page - Standalone Layout */}
            <Route path="/auth" element={<Auth />} />

            {/* OAuth Callback Redirect Endpoint */}
            <Route path="/auth/callback" element={<AuthCallback />} />

            {/* Dashboard Redirect handler */}
            <Route
              path="/dashboard"
              element={<Navigate to="/" replace />}
            />

            {/* Core App Workspace Pages - Wrapped in MainLayout & AuthGuard */}
            <Route
              path="/"
              element={
                <AuthGuard>
                  <MainLayout>
                    <Home />
                  </MainLayout>
                </AuthGuard>
              }
            />
            <Route
              path="/projects"
              element={
                <AuthGuard>
                  <MainLayout>
                    <Projects />
                  </MainLayout>
                </AuthGuard>
              }
            />
            <Route
              path="/build"
              element={
                <AuthGuard>
                  <MainLayout>
                    <Build />
                  </MainLayout>
                </AuthGuard>
              }
            />
            <Route
              path="/settings"
              element={
                <AuthGuard>
                  <MainLayout>
                    <Settings />
                  </MainLayout>
                </AuthGuard>
              }
            />

            {/* 404 Fallback - Standalone layout */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </SessionProvider>
    </ErrorBoundary>
  );
}
