import { Link } from 'react-router-dom';
import { MapPin, Clock, Building2, Heart, Briefcase } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';
import { Card, Badge } from '../ui';
import { Job } from '../../types';
import { useState } from 'react';
import { supabase } from '../../lib/supabase';

interface JobCardProps {
  job: Job;
  showActions?: boolean;
}

export function JobCard({ job, showActions = true }: JobCardProps) {
  const { t } = useLanguage();
  const { user, profile } = useAuth();
  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const getDaysAgo = (date: string) => {
    const days = Math.floor((new Date().getTime() - new Date(date).getTime()) / (1000 * 60 * 60 * 24));
    return days === 0 ? 'Today' : `${days} ${t('daysAgo')}`;
  };

  const getSalaryDisplay = (min?: number | null, max?: number | null, type?: string) => {
    if (!min && !max) return 'Not specified';
    const salaryType = type ? t(`per${type.charAt(0).toUpperCase()}${type.slice(1)}` as any) : '';
    if (min && max) return `$${min.toLocaleString()} - $${max.toLocaleString()}${salaryType}`;
    if (min) return `From $${min.toLocaleString()}${salaryType}`;
    if (max) return `Up to $${max.toLocaleString()}${salaryType}`;
    return 'Not specified';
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

  const handleSaveToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user || !profile) return;

    setSaving(true);
    try {
      if (isSaved) {
        await supabase.from('saved_jobs').delete().eq('job_id', job.id).eq('user_id', profile.id);
        setIsSaved(false);
      } else {
        await supabase.from('saved_jobs').insert({ job_id: job.id, user_id: profile.id });
        setIsSaved(true);
      }
    } catch (error) {
      console.error('Error toggling save:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Link to={`/jobs/${job.slug}`}>
      <Card hover className="h-full">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-xl bg-secondary-100 dark:bg-secondary-800 flex items-center justify-center overflow-hidden flex-shrink-0">
              {job.company?.logo_url ? (
                <img src={job.company.logo_url} alt={job.company.name} className="w-full h-full object-cover" />
              ) : (
                <Building2 className="w-8 h-8 text-secondary-400" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                {job.is_urgent && <Badge variant="error" size="sm">{t('urgent')}</Badge>}
                {job.is_featured && <Badge variant="warning" size="sm">{t('featured')}</Badge>}
              </div>
              <h3 className="font-semibold text-secondary-900 dark:text-white truncate text-lg">
                {job.title}
              </h3>
              <Link
                to={`/companies/${job.company_id}`}
                onClick={(e) => { e.stopPropagation(); }}
                className="text-sm text-secondary-500 hover:text-primary-600 transition-colors"
              >
                {job.company?.name}
              </Link>
            </div>
            {showActions && user && (
              <button
                onClick={handleSaveToggle}
                disabled={saving}
                className={`p-2 rounded-lg transition-colors ${
                  isSaved
                    ? 'text-error-500 bg-error-50 dark:bg-error-900/20'
                    : 'text-secondary-400 hover:text-error-500 hover:bg-error-50 dark:hover:bg-error-900/20'
                }`}
              >
                <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            )}
          </div>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 text-sm text-secondary-500 mt-4 mb-4">
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {job.location || 'Remote'}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {getDaysAgo(job.created_at)}
            </span>
            <span className="flex items-center gap-1">
              <Briefcase className="w-4 h-4" />
              {job.applications_count} {t('applications')}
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
            {job.experience_level && (
              <Badge variant="secondary" className="capitalize">
                {job.experience_level}
              </Badge>
            )}
          </div>

          {/* Skills */}
          {job.skills && job.skills.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {job.skills.slice(0, 4).map((skill, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 text-xs bg-secondary-100 dark:bg-secondary-800 text-secondary-600 dark:text-secondary-400 rounded"
                >
                  {skill}
                </span>
              ))}
              {job.skills.length > 4 && (
                <span className="px-2 py-0.5 text-xs text-secondary-500">
                  +{job.skills.length - 4} more
                </span>
              )}
            </div>
          )}

          {/* Salary */}
          <div className="flex items-center justify-between pt-4 border-t border-secondary-200 dark:border-secondary-800">
            <p className="font-semibold text-primary-600 dark:text-primary-400">
              {getSalaryDisplay(job.salary_min, job.salary_max, job.salary_type)}
            </p>
          </div>
        </div>
      </Card>
    </Link>
  );
}
