import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { ProfileSetup } from './components/ProfileSetup';
import { SkillAssessment } from './components/SkillAssessment';
import { Dashboard } from './components/Dashboard';
import { JobDetail } from './components/JobDetail';
import { MentorDetail } from './components/MentorDetail';
import { Messages } from './components/Messages';
import { Settings } from './components/Settings';
import { AIInterview } from './components/AIInterview';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/setup" element={<ProfileSetup />} />
          <Route path="/assessment" element={<SkillAssessment />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/job/:id" element={<JobDetail />} />
          <Route path="/mentor/:id" element={<MentorDetail />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/ai-interview" element={<AIInterview />} />
          {/* Catch-all route - redirects any unmatched routes to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}