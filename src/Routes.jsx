import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import GoXLanding from './pages/GoXLanding';
import InterviewAnalytics from './pages/interview-analytics';
import Dashboard from './pages/dashboard';
import ReportsDashboard from './pages/reports-dashboard';
import VirtualInterviewRoom from './pages/virtual-interview-room';
import CandidateProfiles from './pages/candidate-profiles';
import InterviewScheduling from './pages/interview-scheduling';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<GoXLanding />} />
        <Route path="/interview-analytics" element={<InterviewAnalytics />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/reports-dashboard" element={<ReportsDashboard />} />
        <Route path="/virtual-interview-room" element={<VirtualInterviewRoom />} />
        <Route path="/candidate-profiles" element={<CandidateProfiles />} />
        <Route path="/interview-scheduling" element={<InterviewScheduling />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;