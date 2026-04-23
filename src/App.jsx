import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardLayout from './components/layout/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Certifications from './pages/Certifications';
import Projects from './pages/Projects';
import Roadmap from './pages/Roadmap';
import Skills from './pages/Skills';
import Analytics from './pages/Analytics';
import Login from './pages/Login';
import Profile from './pages/Profile';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navigate } from 'react-router-dom';

// Temporary placeholder components for other routes
const Placeholder = ({ title }) => (
  <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
    <h1 className="text-3xl font-bold">{title}</h1>
    <p className="text-slate-400 max-w-md">The {title.toLowerCase()} module is coming soon to your cloud career tracker.</p>
    <div className="px-6 py-2 bg-indigo-600 rounded-lg text-white animate-pulse">Under Construction</div>
  </div>
);

import { AppProvider } from './context/AppContext';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null; // Or a professional loader
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route path="/*" element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/certifications" element={<Certifications />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/roadmap" element={<Roadmap />} />
                    <Route path="/skills" element={<Skills />} />
                    <Route path="/analytics" element={<Analytics />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="*" element={<Placeholder title="404 - Page Not Found" />} />
                  </Routes>
                </DashboardLayout>
              </ProtectedRoute>
            } />
          </Routes>
        </Router>
      </AppProvider>
    </AuthProvider>
  );
}

export default App;
