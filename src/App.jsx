import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useSession } from './session.jsx';
import { Loading } from './ui.jsx';
import Landing from './pages/Landing.jsx';
import Signup from './pages/Signup.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Profile from './pages/Profile.jsx';
import CV from './pages/CV.jsx';
import Jobs from './pages/Jobs.jsx';
import JobDetail from './pages/JobDetail.jsx';
import Applications from './pages/Applications.jsx';
import CareerPath from './pages/CareerPath.jsx';
import Skills from './pages/Skills.jsx';
import Test from './pages/Test.jsx';
import Company from './pages/Company.jsx';

function Protected({ children }) {
  const { profile, ready } = useSession();
  const loc = useLocation();
  if (!ready) return <Loading />;
  if (!profile) return <Navigate to={`/login?next=${encodeURIComponent(loc.pathname)}`} replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
      <Route path="/profile" element={<Protected><Profile /></Protected>} />
      <Route path="/cv" element={<Protected><CV /></Protected>} />
      <Route path="/jobs" element={<Protected><Jobs /></Protected>} />
      <Route path="/jobs/:id" element={<Protected><JobDetail /></Protected>} />
      <Route path="/applications" element={<Protected><Applications /></Protected>} />
      <Route path="/career-path" element={<Protected><CareerPath /></Protected>} />
      <Route path="/skills" element={<Protected><Skills /></Protected>} />
      <Route path="/test/:skill" element={<Protected><Test /></Protected>} />
      <Route path="/company" element={<Company />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
