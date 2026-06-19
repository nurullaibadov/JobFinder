import { useState, useEffect } from 'react';
import { Navigate, Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Briefcase,
  Heart,
  FileText,
  Bell,
  Settings,
  HelpCircle,
  ChevronRight,
  User,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

interface DashboardLayoutProps {
  children: React.ReactNode;
  role?: 'job_seeker' | 'employer' | 'admin';
}

export function DashboardLayout({ children, role }: DashboardLayoutProps) {
  const { profile, loading } = useAuth();
  const { t } = useLanguage();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600" />
      </div>
    );
  }

  if (!profile) {
    return <Navigate to="/login" />;
  }

  if (role && profile.role !== role && profile.role !== 'admin') {
    return <Navigate to="/" />;
  }

  const jobSeekerLinks = [
    { to: '/dashboard', icon: <LayoutDashboard className="w-5 h-5" />, label: t('dashboard') },
    { to: '/dashboard/applications', icon: <FileText className="w-5 h-5" />, label: t('myApplications') },
    { to: '/dashboard/saved', icon: <Heart className="w-5 h-5" />, label: t('savedJobs') },
    { to: '/dashboard/alerts', icon: <Bell className="w-5 h-5" />, label: 'Job Alerts' },
    { to: '/dashboard/profile', icon: <User className="w-5 h-5" />, label: 'Profile' },
    { to: '/dashboard/settings', icon: <Settings className="w-5 h-5" />, label: t('settings') },
  ];

  const employerLinks = [
    { to: '/employer', icon: <LayoutDashboard className="w-5 h-5" />, label: t('dashboard') },
    { to: '/employer/jobs', icon: <Briefcase className="w-5 h-5" />, label: t('myJobs') },
    { to: '/employer/post-job', icon: <FileText className="w-5 h-5" />, label: t('postAJob') },
    { to: '/employer/applicants', icon: <User className="w-5 h-5" />, label: t('applicants') },
    { to: '/employer/company', icon: <Briefcase className="w-5 h-5" />, label: t('companyProfile') },
    { to: '/employer/settings', icon: <Settings className="w-5 h-5" />, label: t('settings') },
  ];

  const adminLinks = [
    { to: '/admin', icon: <LayoutDashboard className="w-5 h-5" />, label: 'Overview' },
    { to: '/admin/users', icon: <User className="w-5 h-5" />, label: t('users') },
    { to: '/admin/jobs', icon: <Briefcase className="w-5 h-5" />, label: t('manageJobs') },
    { to: '/admin/companies', icon: <Briefcase className="w-5 h-5" />, label: t('manageCompanies') },
    { to: '/admin/messages', icon: <FileText className="w-5 h-5" />, label: 'Messages' },
    { to: '/admin/settings', icon: <Settings className="w-5 h-5" />, label: t('settings') },
  ];

  const links = profile.role === 'admin' ? adminLinks : profile.role === 'employer' ? employerLinks : jobSeekerLinks;

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900/30 pt-20">
      <div className="container-custom py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-secondary-900 rounded-2xl border border-secondary-200 dark:border-secondary-800 p-4 sticky top-24">
              {/* Profile */}
              <div className="flex items-center gap-4 p-4 mb-4 bg-secondary-50 dark:bg-secondary-800 rounded-xl">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600 to-primary-500 flex items-center justify-center text-white font-bold text-lg">
                  {profile.full_name?.charAt(0).toUpperCase() || <User className="w-6 h-6" />}
                </div>
                <div>
                  <p className="font-semibold text-secondary-900 dark:text-white">
                    {profile.full_name || 'User'}
                  </p>
                  <p className="text-sm text-secondary-500 capitalize">{profile.role.replace('_', ' ')}</p>
                </div>
              </div>

              {/* Nav Links */}
              <nav className="space-y-1">
                {links.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl transition-colors ${
                      location.pathname === link.to
                        ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                        : 'text-secondary-600 dark:text-secondary-400 hover:bg-secondary-50 dark:hover:bg-secondary-800'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      {link.icon}
                      {link.label}
                    </span>
                    <ChevronRight className={`w-4 h-4 ${location.pathname === link.to ? 'opacity-100' : 'opacity-0'}`} />
                  </Link>
                ))}
              </nav>

              {/* Help */}
              <div className="mt-6 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <HelpCircle className="w-5 h-5 text-primary-600" />
                  <span className="font-semibold text-secondary-900 dark:text-white">Need Help?</span>
                </div>
                <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-3">
                  Check our documentation or contact support.
                </p>
                <Link to="/contact" className="text-sm text-primary-600 dark:text-primary-400 font-medium hover:underline">
                  Contact Support
                </Link>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
