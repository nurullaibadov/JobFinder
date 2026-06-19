import { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  Briefcase,
  Users,
  Eye,
  Clock,
  Plus,
  Building2,
  MoreVertical,
  Edit,
  Trash2,
  Pause,
  Play,
} from 'lucide-react';
import { DashboardLayout } from './DashboardLayout';
import { Card, Badge, Button, LoadingSpinner, Modal } from '../components/ui';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../lib/supabase';
import { Job, Application } from '../types';

export function EmployerDashboard() {
  const { profile } = useAuth();
  const { t } = useLanguage();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [jobToDelete, setJobToDelete] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (!profile) return;

      try {
        // Fetch employer's jobs
        const { data: jobsData } = await supabase
          .from('jobs')
          .select('*, company:companies(*)')
          .eq('posted_by', profile.id)
          .order('created_at', { ascending: false });

        setJobs(jobsData || []);

        // Fetch applications for this employer's jobs
        if (jobsData && jobsData.length > 0) {
          const jobIds = jobsData.map((j) => j.id);
          const { data: appsData } = await supabase
            .from('applications')
            .select('*, job:jobs(*), applicant:profiles(*)')
            .in('job_id', jobIds)
            .order('created_at', { ascending: false })
            .limit(10);

          setApplications(appsData || []);
        }
      } catch (error) {
        console.error('Error fetching employer data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [profile]);

  const handleToggleStatus = async (jobId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'active' ? 'paused' : 'active';
    setActionLoading(true);
    try {
      await supabase
        .from('jobs')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', jobId);
      setJobs(jobs.map((j) => (j.id === jobId ? { ...j, status: newStatus } : j)));
    } catch (error) {
      console.error('Error toggling job status:', error);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteJob = async () => {
    if (!jobToDelete) return;
    setActionLoading(true);
    try {
      await supabase.from('jobs').delete().eq('id', jobToDelete);
      setJobs(jobs.filter((j) => j.id !== jobToDelete));
      setJobToDelete(null);
    } catch (error) {
      console.error('Error deleting job:', error);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout role="employer">
        <div className="flex items-center justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      </DashboardLayout>
    );
  }

  const activeJobs = jobs.filter((j) => j.status === 'active');
  const totalApplicants = applications.length;
  const totalViews = jobs.reduce((acc, j) => acc + (j.views_count || 0), 0);

  const stats = [
    { label: 'Active Jobs', value: activeJobs.length, icon: <Briefcase className="w-5 h-5" />, color: 'primary' },
    { label: 'Total Applicants', value: totalApplicants, icon: <Users className="w-5 h-5" />, color: 'success' },
    { label: 'Total Views', value: totalViews, icon: <Eye className="w-5 h-5" />, color: 'warning' },
    { label: 'Pending Review', value: applications.filter((a) => a.status === 'pending').length, icon: <Clock className="w-5 h-5" />, color: 'accent' },
  ];

  return (
    <DashboardLayout role="employer">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-display font-bold text-secondary-900 dark:text-white mb-2">
              Employer Dashboard
            </h1>
            <p className="text-secondary-600 dark:text-secondary-400">
              Manage your job listings and review applicants.
            </p>
          </div>
          <Link to="/employer/post-job">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              {t('postAJob')}
            </Button>
          </Link>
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

        {/* Recent Jobs */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
              Your Job Listings
            </h2>
            <Link to="/employer/jobs">
              <Button variant="ghost" size="sm">{t('viewAll')}</Button>
            </Link>
          </div>
          {jobs.length === 0 ? (
            <div className="text-center py-8">
              <Briefcase className="w-16 h-16 text-secondary-300 mx-auto mb-4" />
              <p className="text-secondary-500 mb-4">No jobs posted yet</p>
              <Link to="/employer/post-job">
                <Button>{t('postAJob')}</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {jobs.slice(0, 5).map((job) => (
                <div
                  key={job.id}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-secondary-50 dark:bg-secondary-800 rounded-xl"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white dark:bg-secondary-700 flex items-center justify-center overflow-hidden">
                      {job.company?.logo_url ? (
                        <img src={job.company.logo_url} alt={job.company.name} className="w-full h-full object-cover" />
                      ) : (
                        <Building2 className="w-6 h-6 text-secondary-400" />
                      )}
                    </div>
                    <div>
                      <Link
                        to={`/jobs/${job.slug}`}
                        className="font-medium text-secondary-900 dark:text-white hover:text-primary-600"
                      >
                        {job.title}
                      </Link>
                      <div className="flex items-center gap-3 mt-1 text-sm text-secondary-400">
                        <span>{job.location || 'Remote'}</span>
                        <span>{job.applications_count || 0} applicants</span>
                        <span>{job.views_count || 0} views</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={job.status === 'active' ? 'success' : 'secondary'} className="capitalize">
                      {job.status}
                    </Badge>
                    <button
                      onClick={() => handleToggleStatus(job.id, job.status)}
                      disabled={actionLoading}
                      className="p-2 rounded-lg hover:bg-secondary-200 dark:hover:bg-secondary-700 transition-colors"
                      title={job.status === 'active' ? 'Pause' : 'Activate'}
                    >
                      {job.status === 'active' ? (
                        <Pause className="w-4 h-4 text-secondary-500" />
                      ) : (
                        <Play className="w-4 h-4 text-success-500" />
                      )}
                    </button>
                    <Link to={`/employer/jobs/${job.id}/edit`} className="p-2 rounded-lg hover:bg-secondary-200 dark:hover:bg-secondary-700">
                      <Edit className="w-4 h-4 text-secondary-500" />
                    </Link>
                    <button
                      onClick={() => setJobToDelete(job.id)}
                      className="p-2 rounded-lg hover:bg-error-100 dark:hover:bg-error-900/20"
                    >
                      <Trash2 className="w-4 h-4 text-error-500" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Recent Applicants */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
              Recent Applicants
            </h2>
            <Link to="/employer/applicants">
              <Button variant="ghost" size="sm">{t('viewAll')}</Button>
            </Link>
          </div>
          {applications.length === 0 ? (
            <div className="text-center py-8">
              <Users className="w-16 h-16 text-secondary-300 mx-auto mb-4" />
              <p className="text-secondary-500">No applicants yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {applications.slice(0, 5).map((app) => (
                <div
                  key={app.id}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-secondary-50 dark:bg-secondary-800 rounded-xl"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                      <span className="font-semibold text-primary-600">
                        {app.applicant?.full_name?.charAt(0).toUpperCase() || 'U'}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-secondary-900 dark:text-white">
                        {app.applicant?.full_name || 'Unknown'}
                      </p>
                      <p className="text-sm text-secondary-500">{app.job?.title}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      variant={app.status === 'pending' ? 'warning' : app.status === 'shortlisted' ? 'success' : 'secondary'}
                      className="capitalize"
                    >
                      {app.status}
                    </Badge>
                    <Link to={`/employer/applicants/${app.id}`}>
                      <Button variant="secondary" size="sm">Review</Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!jobToDelete}
        onClose={() => setJobToDelete(null)}
        title="Delete Job"
      >
        <p className="text-secondary-600 dark:text-secondary-400 mb-6">
          Are you sure you want to delete this job? This action cannot be undone.
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setJobToDelete(null)}>
            {t('cancel')}
          </Button>
          <Button variant="primary" onClick={handleDeleteJob} loading={actionLoading} className="bg-error-600 hover:bg-error-700">
            {t('delete')}
          </Button>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
