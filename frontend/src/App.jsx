import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { LiveProvider } from "./context/LiveContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ChatbotWidget } from "./components/Chatbot/ChatbotWidget";
import { ProtectedRoute } from "./components/ProtectedRoute";

import { LandingPage } from "./pages/LandingPage";
import { Dashboard } from "./pages/Dashboard";
import { EmergencyMapPage } from "./pages/EmergencyMapPage";
import { EmergencyRequestsPage } from "./pages/EmergencyRequestsPage";
import { ResourceManagementPage } from "./pages/ResourceManagementPage";
import { ReliefSheltersPage } from "./pages/ReliefSheltersPage";
import { AIPredictionPage } from "./pages/AIPredictionPage";
import { ReportsPage } from "./pages/ReportsPage";

// Role-Based Dashboards
import { CitizenDashboard } from "./pages/Dashboards/CitizenDashboard";
import { VolunteerDashboard } from "./pages/Dashboards/VolunteerDashboard";
import { NgoDashboard } from "./pages/Dashboards/NgoDashboard";
import { FieldOfficerDashboard } from "./pages/Dashboards/FieldOfficerDashboard";
import { AdminDashboard } from "./pages/Dashboards/AdminDashboard";

// Auth Pages
import { LoginPage } from "./pages/Auth/LoginPage";
import { RegisterPage } from "./pages/Auth/RegisterPage";
import { VerifyOtpPage } from "./pages/Auth/VerifyOtpPage";
import { ForgotPasswordPage } from "./pages/Auth/ForgotPasswordPage";
import { AccessDeniedPage } from "./pages/Auth/AccessDeniedPage";

const RootRedirect = () => {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return null;
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : <Navigate to="/auth/login" replace />;
};

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location}>
        {/* Public Root */}
        <Route path="/" element={<RootRedirect />} />
        <Route path="/landing" element={<LandingPage />} />

        {/* Protected Operational Routes (Require Login & RBAC) */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN', 'NGO', 'FIELD_OFFICER', 'VOLUNTEER', 'CITIZEN']}>
              <Dashboard />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/map" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN', 'NGO', 'FIELD_OFFICER', 'VOLUNTEER', 'CITIZEN']}>
              <EmergencyMapPage />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/requests" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN', 'NGO', 'FIELD_OFFICER', 'VOLUNTEER', 'CITIZEN']}>
              <EmergencyRequestsPage />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/resources" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN', 'NGO']}>
              <ResourceManagementPage />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/volunteers" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN', 'FIELD_OFFICER']}>
              <VolunteerDashboard />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/shelters" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN', 'NGO', 'FIELD_OFFICER']}>
              <ReliefSheltersPage />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/ai-prediction" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN', 'NGO']}>
              <AIPredictionPage />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/reports" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN', 'NGO', 'FIELD_OFFICER']}>
              <ReportsPage />
            </ProtectedRoute>
          } 
        />

        {/* Auth Routes */}
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/login" element={<Navigate to="/auth/login" replace />} />

        <Route path="/auth/register" element={<RegisterPage />} />
        <Route path="/register" element={<Navigate to="/auth/register" replace />} />

        <Route path="/auth/verify-otp" element={<VerifyOtpPage />} />
        <Route path="/verify-otp" element={<Navigate to="/auth/verify-otp" replace />} />

        <Route path="/auth/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/forgot-password" element={<Navigate to="/auth/forgot-password" replace />} />

        <Route path="/auth/access-denied" element={<AccessDeniedPage />} />
        <Route path="/access-denied" element={<Navigate to="/auth/access-denied" replace />} />

        {/* Role-Specific Dedicated Command Dashboards */}
        <Route 
          path="/citizen/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['CITIZEN', 'ADMIN']}>
              <CitizenDashboard />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/volunteer/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['VOLUNTEER', 'FIELD_OFFICER', 'ADMIN']}>
              <VolunteerDashboard />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/ngo/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['NGO', 'ADMIN']}>
              <NgoDashboard />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/officer/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['FIELD_OFFICER', 'ADMIN']}>
              <FieldOfficerDashboard />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/admin/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

export const App = () => {
  return (
    <Router>
      <AuthProvider>
        <LiveProvider>
          <div className="min-h-screen w-full max-w-[100vw] overflow-x-hidden flex flex-col bg-mixture-canvas font-['Karla',sans-serif] text-[#111827] selection:bg-[#0D9488]/20 selection:text-[#111827]">
            <Navbar />
            <main className="flex-grow w-full max-w-[100vw] overflow-x-hidden">
              <AnimatedRoutes />
            </main>
            <Footer />
            <ChatbotWidget />
          </div>
        </LiveProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
