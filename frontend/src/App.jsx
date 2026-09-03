import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';

// Layouts
import PublicLayout from './layouts/PublicLayout';
import MainLayout from './layouts/MainLayout';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import OnboardingPage from './pages/OnboardingPage';
import DashboardPage from './pages/DashboardPage';
import DSAPracticePage from './pages/DSAPracticePage';
import DSAProblemPage from './pages/DSAProblemPage';
import CompaniesPage from './pages/CompaniesPage';
import CompanyDetailPage from './pages/CompanyDetailPage';
import MockInterviewPage from './pages/MockInterviewPage';
import InterviewSessionPage from './pages/InterviewSessionPage';
import InterviewResultPage from './pages/InterviewResultPage';
import ExperiencesPage from './pages/ExperiencesPage';
import JobsPage from './pages/JobsPage';
import InternshipsPage from './pages/InternshipsPage';
import HackathonsPage from './pages/HackathonsPage';
import ProgressPage from './pages/ProgressPage';
import ResourcesPage from './pages/ResourcesPage';
import SavedItemsPage from './pages/SavedItemsPage';
import ProfileSettingsPage from './pages/ProfileSettingsPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Routes */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
              </Route>

              {/* Onboarding Wizard */}
              <Route path="/onboarding" element={<OnboardingPage />} />

              {/* Main Authenticated Student Workspace */}
              <Route element={<MainLayout />}>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/dsa" element={<DSAPracticePage />} />
                <Route path="/dsa/:id" element={<DSAProblemPage />} />
                <Route path="/companies" element={<CompaniesPage />} />
                <Route path="/companies/:id" element={<CompanyDetailPage />} />
                <Route path="/interview" element={<MockInterviewPage />} />
                <Route path="/interview/:id" element={<InterviewSessionPage />} />
                <Route path="/interview/:id/result" element={<InterviewResultPage />} />
                <Route path="/experiences" element={<ExperiencesPage />} />
                <Route path="/jobs" element={<JobsPage />} />
                <Route path="/internships" element={<InternshipsPage />} />
                <Route path="/hackathons" element={<HackathonsPage />} />
                <Route path="/progress" element={<ProgressPage />} />
                <Route path="/resources" element={<ResourcesPage />} />
                <Route path="/saved" element={<SavedItemsPage />} />
                <Route path="/settings" element={<ProfileSettingsPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
