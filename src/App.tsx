import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, LanguageProvider, AuthProvider } from './contexts';

// Pages
import { HomePage } from './pages/HomePage';
import { JobsPage } from './pages/JobsPage';
import { JobDetailPage } from './pages/JobDetailPage';
import { CompaniesPage } from './pages/CompaniesPage';
import { CompanyDetailPage } from './pages/CompanyDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

// Dashboard Pages
import { DashboardPage } from './pages/DashboardPage';
import { ApplicationsPage } from './pages/ApplicationsPage';
import { SavedJobsPage } from './pages/SavedJobsPage';
import { EmployerDashboard } from './pages/EmployerDashboard';
import { PostJobPage } from './pages/PostJobPage';
import { AdminPanel } from './pages/AdminPanel';

// Auth Pages
import { LoginPage } from './auth/LoginPage';
import { RegisterPage } from './auth/RegisterPage';

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <Router>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/jobs" element={<JobsPage />} />
              <Route path="/jobs/:slug" element={<JobDetailPage />} />
              <Route path="/companies" element={<CompaniesPage />} />
              <Route path="/companies/:id" element={<CompanyDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />

              {/* Auth Routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* Job Seeker Dashboard */}
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/dashboard/applications" element={<ApplicationsPage />} />
              <Route path="/dashboard/saved" element={<SavedJobsPage />} />

              {/* Employer Dashboard */}
              <Route path="/employer" element={<EmployerDashboard />} />
              <Route path="/employer/post-job" element={<PostJobPage />} />

              {/* Admin Panel */}
              <Route path="/admin" element={<AdminPanel />} />
            </Routes>
          </Router>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
