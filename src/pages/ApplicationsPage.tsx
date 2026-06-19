import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Briefcase, Clock, CheckCircle, XCircle } from 'lucide-react';
import { DashboardLayout } from './DashboardLayout';
import { Card, Badge, Button, LoadingSpinner } from '../components/ui';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../lib/supabase';
import { Application } from '../types';

export function ApplicationsPage() {
  const { profile } = useAuth();
  const { t } = useLanguage();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchApplications = async () => {
      if (!profile) return;

      try {
        const { data } = await supabase
          .from('applications')
          .select('*, job:jobs(*, company:companies(*))')
          .eq('applicant_id', profile.id)
          .order('created_at', { ascending: false });

        setApplications(data || []);
      } catch (error) {
        console.error('Error fetching applications:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [profile]);

  const getStatusColor = (status: string): 'primary' | 'success' | 'warning' | 'error' | 'secondary' => {
    switch (status) {
      case 'pending': return 'primary';
      case 'reviewing': return 'warning';
      case 'shortlisted': return 'success';
      case 'interviewed': return 'primary';
      case 'offered': return 'success';
      case 'hired': return 'success';
      case 'rejected': return 'error';
      case 'withdrawn': return 'secondary';
      default: return 'secondary';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'offered':
      case 'hired':
      case 'shortlisted':
        return <CheckCircle className="w-4 h-4" />;
      case 'rejected': return <XCircle className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const filteredApplications = filter === 'all'
    ? applications
    : applications.filter((app) => app.status === filter);

  const statusCounts = applications.reduce((acc, app) => {
    acc[app.status] = (acc[app.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-display font-bold text-secondary-900 dark:text-white mb-2">
            {t('myApplications')}
          </h1>
          <p className="text-secondary-600 dark:text-secondary-400">
            Track and manage all your job applications.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          <Button
            variant={filter === 'all' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setFilter('all')}
          >
            All ({applications.length})
          </Button>
          <Button
            variant={filter === 'pending' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setFilter('pending')}
          >
            Pending ({statusCounts['pending'] || 0})
          </Button>
          <Button
            variant={filter === 'interviewed' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setFilter('interviewed')}
          >
            Interviews ({statusCounts['interviewed'] || 0})
          </Button>
          <Button
            variant={filter === 'offered' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setFilter('offered')}
          >
            Offers ({statusCounts['offered'] || 0})
          </Button>
          <Button
            variant={filter === 'rejected' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setFilter('rejected')}
          >
            Rejected ({statusCounts['rejected'] || 0})
          </Button>
        </div>

        {/* Applications List */}
        {filteredApplications.length === 0 ? (
          <Card className="p-8 text-center">
            <Briefcase className="w-16 h-16 text-secondary-300 mx-auto mb-4" />
            <p className="text-secondary-500 mb-4">No applications found</p>
            <Link to="/jobs">
              <Button>Browse Jobs</Button>
            </Link>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredApplications.map((app) => (
              <Card key={app.id} className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl bg-secondary-100 dark:bg-secondary-800 flex items-center justify-center overflow-hidden flex-shrink-0">
                      {app.job?.company?.logo_url ? (
                        <img src={app.job.company.logo_url} alt={app.job.company.name} className="w-full h-full object-cover" />
                      ) : (
                        <Briefcase className="w-8 h-8 text-secondary-400" />
                      )}
                    </div>
                    <div>
                      <Link
                        to={`/jobs/${app.job?.slug}`}
                        className="text-lg font-semibold text-secondary-900 dark:text-white hover:text-primary-600"
                      >
                        {app.job?.title}
                      </Link>
                      <p className="text-secondary-500">{app.job?.company?.name}</p>
                      <div className="flex items-center gap-3 mt-1 text-sm text-secondary-400">
                        <span>{app.job?.location || 'Remote'}</span>
                        <span>Applied {new Date(app.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge variant={getStatusColor(app.status)} className="capitalize">
                      {getStatusIcon(app.status)}
                      <span className="ml-1">{app.status}</span>
                    </Badge>
                    <Link to={`/jobs/${app.job?.slug}`}>
                      <Button variant="secondary" size="sm">View Job</Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
