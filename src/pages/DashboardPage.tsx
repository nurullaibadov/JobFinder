import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Heart, Clock, TrendingUp, FileText } from 'lucide-react';
import { DashboardLayout } from './DashboardLayout';
import { Card, Badge, Button, LoadingSpinner } from '../components/ui';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../lib/supabase';
import { Application, SavedJob, Job } from '../types';

export function DashboardPage() {
  const { profile } = useAuth();
  const { t } = useLanguage();
  const [applications, setApplications] = useState<Application[]>([]);
  const [savedJobs, setSavedJobs] = useState<SavedJob[]>([]);
  const [recentJobs, setRecentJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!profile) return;

      try {
        // Fetch applications
        const { data: appsData } = await supabase
          .from('applications')
          .select('*, job:jobs(*, company:companies(*))')
          .eq('applicant_id', profile.id)
          .order('created_at', { ascending: false })
          .limit(5);

        setApplications(appsData || []);

        // Fetch saved jobs
        const { data: savedData } = await supabase
          .from('saved_jobs')
          .select('*, job:jobs(*, company:companies(*))')
          .eq('user_id', profile.id)
          .order('created_at', { ascending: false })
          .limit(5);

        setSavedJobs(savedData || []);

        // Fetch recent jobs
        const { data: jobsData } = await supabase
          .from('jobs')
          .select('*, company:companies(*)')
          .eq('status', 'active')
          .order('created_at', { ascending: false })
          .limit(4);

        setRecentJobs(jobsData || []);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [profile]);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      </DashboardLayout>
    );
  }

  const stats = [
    { label: 'Applications', value: applications.length, icon: <FileText className="w-5 h-5" />, color: 'primary' },
    { label: 'Saved Jobs', value: savedJobs.length, icon: <Heart className="w-5 h-5" />, color: 'success' },
    { label: 'Interviews', value: applications.filter(a => a.status === 'interviewed').length, icon: <Clock className="w-5 h-5" />, color: 'warning' },
    { label: 'Offers', value: applications.filter(a => a.status === 'offered').length, icon: <TrendingUp className="w-5 h-5" />, color: 'accent' },
  ];

  const getStatusColor = (status: string): 'primary' | 'success' | 'warning' | 'error' => {
    switch (status) {
      case 'pending': return 'primary';
      case 'reviewing': return 'warning';
      case 'shortlisted': return 'success';
      case 'interviewed': return 'primary';
      case 'offered': return 'success';
      case 'hired': return 'success';
      case 'rejected': return 'error';
      default: return 'secondary' as any;
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-secondary-900 dark:text-white mb-2">
            Welcome back, {profile?.full_name?.split(' ')[0] || 'User'}
          </h1>
          <p className="text-secondary-600 dark:text-secondary-400">
            Track your job applications and discover new opportunities.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <Card key={i} className="p-6">
              <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg bg-${stat.color}-100 dark:bg-${stat.color}-900/30 text-${stat.color}-600 mb-3`}>
                {stat.icon}
              </div>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">{stat.value}</p>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">{stat.label}</p>
            </Card>
          ))}
        </div>

        {/* Recent Applications */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
              Recent Applications
            </h2>
            <Link to="/dashboard/applications">
              <Button variant="ghost" size="sm">{t('viewAll')}</Button>
            </Link>
          </div>
          {applications.length === 0 ? (
            <div className="text-center py-8">
              <FileText className="w-12 h-12 text-secondary-300 mx-auto mb-3" />
              <p className="text-secondary-500">No applications yet</p>
              <Link to="/jobs" className="text-primary-600 text-sm mt-2 inline-block hover:underline">
                Browse jobs
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {applications.map((app) => (
                <div
                  key={app.id}
                  className="flex items-center justify-between p-4 bg-secondary-50 dark:bg-secondary-800 rounded-xl"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white dark:bg-secondary-700 flex items-center justify-center overflow-hidden">
                      {app.job?.company?.logo_url ? (
                        <img src={app.job.company.logo_url} alt={app.job.company.name} className="w-full h-full object-cover" />
                      ) : (
                        <Briefcase className="w-6 h-6 text-secondary-400" />
                      )}
                    </div>
                    <div>
                      <Link to={`/jobs/${app.job?.slug}`} className="font-medium text-secondary-900 dark:text-white hover:text-primary-600">
                        {app.job?.title}
                      </Link>
                      <p className="text-sm text-secondary-500">{app.job?.company?.name}</p>
                    </div>
                  </div>
                  <Badge variant={getStatusColor(app.status)} className="capitalize">
                    {app.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Saved Jobs */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
              Saved Jobs
            </h2>
            <Link to="/dashboard/saved">
              <Button variant="ghost" size="sm">{t('viewAll')}</Button>
            </Link>
          </div>
          {savedJobs.length === 0 ? (
            <div className="text-center py-8">
              <Heart className="w-12 h-12 text-secondary-300 mx-auto mb-3" />
              <p className="text-secondary-500">No saved jobs</p>
              <Link to="/jobs" className="text-primary-600 text-sm mt-2 inline-block hover:underline">
                Browse jobs
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {savedJobs.slice(0, 4).map((saved) => (
                <Link
                  key={saved.id}
                  to={`/jobs/${saved.job?.slug}`}
                  className="flex items-center gap-4 p-4 bg-secondary-50 dark:bg-secondary-800 rounded-xl hover:bg-secondary-100 dark:hover:bg-secondary-700 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-white dark:bg-secondary-700 flex items-center justify-center overflow-hidden flex-shrink-0">
                    {saved.job?.company?.logo_url ? (
                      <img src={saved.job.company.logo_url} alt={saved.job.company.name} className="w-full h-full object-cover" />
                    ) : (
                      <Briefcase className="w-6 h-6 text-secondary-400" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-secondary-900 dark:text-white truncate">
                      {saved.job?.title}
                    </p>
                    <p className="text-sm text-secondary-500 truncate">{saved.job?.company?.name}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </Card>

        {/* Recent Jobs */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
              Recommended Jobs
            </h2>
            <Link to="/jobs">
              <Button variant="ghost" size="sm">{t('viewAll')}</Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {recentJobs.map((job) => (
              <Link
                key={job.id}
                to={`/jobs/${job.slug}`}
                className="flex items-center gap-4 p-4 bg-secondary-50 dark:bg-secondary-800 rounded-xl hover:bg-secondary-100 dark:hover:bg-secondary-700 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-white dark:bg-secondary-700 flex items-center justify-center overflow-hidden flex-shrink-0">
                  {job.company?.logo_url ? (
                    <img src={job.company.logo_url} alt={job.company.name} className="w-full h-full object-cover" />
                  ) : (
                    <Briefcase className="w-6 h-6 text-secondary-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-secondary-900 dark:text-white truncate">
                    {job.title}
                  </p>
                  <p className="text-sm text-secondary-500 truncate">{job.company?.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="secondary" size="sm">{job.location || 'Remote'}</Badge>
                    <Badge variant="success" size="sm">{job.job_type.replace('-', ' ')}</Badge>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
