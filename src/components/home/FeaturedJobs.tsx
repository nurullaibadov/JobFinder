import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Clock, Building2, Heart } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button, Card, Badge } from '../ui';
import { Job } from '../../types';
import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';

export function FeaturedJobs() {
  const { t } = useLanguage();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const { data, error } = await supabase
          .from('jobs')
          .select(`*, company:companies(*)`)
          .eq('status', 'active')
          .eq('is_featured', true)
          .order('created_at', { ascending: false })
          .limit(6);

        if (error) throw error;
        setJobs(data || []);
      } catch (error) {
        console.error('Error fetching jobs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const getSalaryType = (type: string) => {
    switch (type) {
      case 'yearly': return t('perYear');
      case 'monthly': return t('perMonth');
      case 'hourly': return t('perHour');
      default: return '';
    }
  };

  const formatSalary = (min?: number | null, max?: number | null, type?: string) => {
    if (!min && !max) return 'Not specified';
    const salaryType = type ? getSalaryType(type) : '';
    if (min && max) return `$${min.toLocaleString()} - $${max.toLocaleString()}${salaryType}`;
    if (min) return `From $${min.toLocaleString()}${salaryType}`;
    if (max) return `Up to $${max.toLocaleString()}${salaryType}`;
    return 'Not specified';
  };

  const getDaysAgo = (date: string) => {
    const days = Math.floor((new Date().getTime() - new Date(date).getTime()) / (1000 * 60 * 60 * 24));
    return days === 0 ? 'Today' : `${days} ${t('daysAgo')}`;
  };

  const getJobTypeVariant = (type: string): 'primary' | 'secondary' | 'success' | 'warning' => {
    switch (type) {
      case 'full-time': return 'success';
      case 'part-time': return 'warning';
      case 'contract': return 'primary';
      case 'freelance': return 'secondary';
      default: return 'primary';
    }
  };

  const getRemoteLabel = (type: string) => {
    switch (type) {
      case 'remote': return t('remote');
      case 'hybrid': return t('hybrid');
      default: return t('onsite');
    }
  };

  return (
    <section className="py-20 bg-secondary-50 dark:bg-secondary-900/50">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <Badge variant="primary" size="sm" className="mb-3">{t('featured')}</Badge>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary-900 dark:text-white">
              {t('latestJobs')}
            </h2>
            <p className="mt-3 text-secondary-600 dark:text-secondary-400">
              Discover the latest opportunities from top companies
            </p>
          </div>
          <Link to="/jobs">
            <Button variant="outline">
              {t('viewAll')}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse bg-white dark:bg-secondary-900 rounded-2xl p-6 border border-secondary-200 dark:border-secondary-800">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-secondary-200 dark:bg-secondary-800 rounded-xl" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-secondary-200 dark:bg-secondary-800 rounded w-3/4" />
                    <div className="h-3 bg-secondary-200 dark:bg-secondary-800 rounded w-1/2" />
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="h-3 bg-secondary-200 dark:bg-secondary-800 rounded" />
                  <div className="h-3 bg-secondary-200 dark:bg-secondary-800 rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-secondary-500">{t('noResults')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job, index) => (
              <Link
                key={job.id}
                to={`/jobs/${job.slug}`}
                className="block animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Card hover className="h-full">
                  <div className="p-6">
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-16 h-16 rounded-xl bg-secondary-100 dark:bg-secondary-800 flex items-center justify-center overflow-hidden">
                        {job.company?.logo_url ? (
                          <img src={job.company.logo_url} alt={job.company.name} className="w-full h-full object-cover" />
                        ) : (
                          <Building2 className="w-8 h-8 text-secondary-400" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          {job.is_urgent && (
                            <Badge variant="error" size="sm">{t('urgent')}</Badge>
                          )}
                          {job.is_featured && (
                            <Badge variant="warning" size="sm">{t('featured')}</Badge>
                          )}
                        </div>
                        <h3 className="font-semibold text-secondary-900 dark:text-white truncate">
                          {job.title}
                        </h3>
                        <p className="text-sm text-secondary-500 truncate">
                          {job.company?.name}
                        </p>
                      </div>
                    </div>

                    {/* Meta */}
                    <div className="flex flex-wrap items-center gap-3 text-sm text-secondary-500 mb-4">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {job.location || 'Remote'}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {getDaysAgo(job.created_at)}
                      </span>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant={getJobTypeVariant(job.job_type)}>
                        {t(job.job_type.replace('-', ''))}
                      </Badge>
                      <Badge variant="secondary">
                        {getRemoteLabel(job.remote_type)}
                      </Badge>
                    </div>

                    {/* Salary */}
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-primary-600 dark:text-primary-400">
                        {formatSalary(job.salary_min, job.salary_max, job.salary_type)}
                      </p>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
