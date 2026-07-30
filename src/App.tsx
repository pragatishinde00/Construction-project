import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProjectProvider } from './context/ProjectContext';
import { ThemeProvider } from './context/ThemeContext';

// Pages
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';

// App Workspace Pages
import { AppLayout } from './pages/app/AppLayout';
import { AppOverview } from './pages/app/AppOverview';
import { AppProjectConfig } from './pages/app/AppProjectConfig';
import { AppBlueprint } from './pages/app/AppBlueprint';
import { AppMaterials } from './pages/app/AppMaterials';
import { AppBudget } from './pages/app/AppBudget';
import { AppTimeline } from './pages/app/AppTimeline';
import { AppOptimizer } from './pages/app/AppOptimizer';
import { AppScenarios } from './pages/app/AppScenarios';
import { AppConstruction } from './pages/app/AppConstruction';
import { AppAiDesigner } from './pages/app/AppAiDesigner';
import { AppHistory } from './pages/app/AppHistory';

// Newly Added Module Pages
import AppStructuralRisk from './pages/app/AppStructuralRisk';
import AppQuoteVerification from './pages/app/AppQuoteVerification';
import AppProcurement from './pages/app/AppProcurement';
import AppSustainability from './pages/app/AppSustainability';
import AppProgressTracker from './pages/app/AppProgressTracker';
import AppContractors from './pages/app/AppContractors';
import AppDocuments from './pages/app/AppDocuments';
import AppAnalytics from './pages/app/AppAnalytics';
import AppScoreCard from './pages/app/AppScoreCard';

import AppTasks from './pages/app/AppTasks';
import DashboardPage from './pages/DashboardPage';

export function App() {
  return (
    <ThemeProvider>
      <ProjectProvider>
        <BrowserRouter>
          <Routes>
            {/* 1. Public Marketing Landing Page */}
            <Route path="/" element={<LandingPage />} />

            {/* 2. Authentication Pages */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />

            {/* Direct /dashboard Route */}
            <Route path="/dashboard" element={<Navigate to="/app/dashboard" replace />} />

            {/* 3. NexBuild SaaS Application Workspace */}
            <Route path="/app" element={<AppLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="overview" element={<AppOverview />} />
              <Route path="tasks" element={<AppTasks />} />
              <Route path="designer" element={<AppAiDesigner />} />
              <Route path="history" element={<AppHistory />} />
              <Route path="project" element={<AppProjectConfig />} />
              <Route path="blueprint" element={<AppBlueprint />} />
              <Route path="materials" element={<AppMaterials />} />
              <Route path="budget" element={<AppBudget />} />
              <Route path="timeline" element={<AppTimeline />} />
              <Route path="optimizer" element={<AppOptimizer />} />
              <Route path="scenarios" element={<AppScenarios />} />
              <Route path="construction" element={<AppConstruction />} />
              
              {/* New Modules */}
              <Route path="structural-risk" element={<AppStructuralRisk />} />
              <Route path="quote-verifier" element={<AppQuoteVerification />} />
              <Route path="procurement" element={<AppProcurement />} />
              <Route path="sustainability" element={<AppSustainability />} />
              <Route path="progress" element={<AppProgressTracker />} />
              <Route path="contractors" element={<AppContractors />} />
              <Route path="documents" element={<AppDocuments />} />
              <Route path="analytics" element={<AppAnalytics />} />
              <Route path="score-card" element={<AppScoreCard />} />
            </Route>

            {/* Catch-all Redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ProjectProvider>
    </ThemeProvider>
  );
}

export default App;
