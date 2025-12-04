import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Sidebar from '../components/Sidebar/Sidebar';
import Loader from '../components/Loader';
import { Menu } from 'lucide-react';

import Login from '../pages/Auth/Login';
import Register from '../pages/Auth/Register';
import ForgotPassword from '../pages/Auth/ForgotPassword';
import ResetPassword from '../pages/Auth/ResetPassword';
import LoginWithCode from '../pages/Auth/LoginWithCode';
import PendingApproval from '../pages/Auth/PendingApproval';
import Home from '../pages/Home';
import About from '../pages/About';
import DocUploader from '../pages/DocUploader';
import Assistant from '../pages/Assistant';
import SmartSolution from '../pages/SmartSolution';
import Settings from '../pages/Settings';
import AccessManagement from '../pages/AccessManagement';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, profile, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader size="lg" text="Loading..." />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (profile && profile.access_status !== 'approved') {
    return <Navigate to="/pending-approval" replace />;
  }

  return <>{children}</>;
}

function AuthRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader size="lg" text="Loading..." />
      </div>
    );
  }

  if (user) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: '#F8F9FB' }}>
      {/* Bouton hamburger pour mobile */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="fixed top-4 left-4 z-30 lg:hidden p-3 bg-gradient-to-br from-[#36C98E] to-[#3BA3F2] text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
      >
        <Menu className="w-6 h-6" />
      </button>

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 lg:ml-64">
        {children}
      </div>
    </div>
  );
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            <AuthRoute>
              <Login />
            </AuthRoute>
          }
        />
        <Route
          path="/register"
          element={
            <AuthRoute>
              <Register />
            </AuthRoute>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <AuthRoute>
              <ForgotPassword />
            </AuthRoute>
          }
        />
        <Route
          path="/reset-password"
          element={
            <ResetPassword />
          }
        />
        <Route
          path="/login-with-code"
          element={
            <AuthRoute>
              <LoginWithCode />
            </AuthRoute>
          }
        />
        <Route
          path="/pending-approval"
          element={<PendingApproval />}
        />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <Home />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/about"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <About />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/docs-uploader"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <DocUploader />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/assistant"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <Assistant />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/smart-solution"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <SmartSolution />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <Settings />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/access-management"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <AccessManagement />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
