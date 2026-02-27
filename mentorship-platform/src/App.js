import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import MentorList from './pages/MentorList';
import ScheduleSession from './pages/ScheduleSession';
import MenteeDashboard from './pages/MenteeDashboard';
import ProgressTracker from './pages/ProgressTracker';
import AdminDashboard from './pages/AdminDashboard';
import MentorManagement from './pages/MentorManagement';
import SessionManagement from './pages/SessionManagement';
import AdminProgressTracking from './pages/AdminProgressTracking';
import ForgotPassword from './pages/ForgotPassword';

import './App.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="flex flex-col min-h-screen bg-gray-50">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/register" element={<Register />} />
              <Route path="/mentors" element={<MentorList />} />

              {/* Mentee Routes */}
              <Route
                path="/schedule-session"
                element={
                  <ProtectedRoute requiredRole="mentee">
                    <ScheduleSession />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/mentee/dashboard"
                element={
                  <ProtectedRoute requiredRole="mentee">
                    <MenteeDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/mentee/progress"
                element={
                  <ProtectedRoute requiredRole="mentee">
                    <ProgressTracker />
                  </ProtectedRoute>
                }
              />

              {/* Admin Routes */}
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute requiredRole="admin">
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/mentors"
                element={
                  <ProtectedRoute requiredRole="admin">
                    <MentorManagement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/sessions"
                element={
                  <ProtectedRoute requiredRole="admin">
                    <SessionManagement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/progress"
                element={
                  <ProtectedRoute requiredRole="admin">
                    <AdminProgressTracking />
                  </ProtectedRoute>
                }
              />

              {/* Catch-all */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
