import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Briefcase } from 'lucide-react';
import { DashboardLayout } from './DashboardLayout';
import { JobCard } from '../components/jobs';
import { Card, Button, LoadingSpinner } from '../components/ui';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../lib/supabase';
import { SavedJob } from '../types';

export function SavedJobsPage() {
  const { profile } = useAuth();
  const { t } = useLanguage();
  const [savedJobs, setSavedJobs] = useState<SavedJob[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSavedJobs = async () => {
      if (!profile) return;

      try {
        const { data } = await supabase
          .from('saved_jobs')
          .select('*, job:jobs(*, company:companies(*))')
          .eq('user_id', profile.id)
          .order('created_at', { ascending: false });

        setSavedJobs(data || []);
      } catch (error) {
        console.error('Error fetching saved jobs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSavedJobs();
  }, [profile]);

  const handleUnsave = async (jobId: string) => {
    if (!profile) return;
    try {
      await supabase.from('saved_jobs').delete().eq('job_id', jobId).eq('user_id', profile.id);
      setSavedJobs(savedJobs.filter((sj) => sj.job_id !== jobId));
    } catch (error) {
      console.error('Error unsaving job:', error);
    }
  };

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
            {t('savedJobs')}
          </h1>
          <p className="text-secondary-600 dark:text-secondary-400">
            Jobs you've bookmarked for later.
          </p>
        </div>

        {/* Saved Jobs List */}
        {savedJobs.length === 0 ? (
          <Card className="p-8 text-center">
            <Heart className="w-16 h-16 text-secondary-300 mx-auto mb-4" />
            <p className="text-secondary-500 mb-4">No saved jobs</p>
            <Link to="/jobs">
              <Button>Browse Jobs</Button>
            </Link>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {savedJobs.map((saved) => (
              saved.job ? (
                <div key={saved.id} className="relative">
                  <JobCard job={saved.job} showActions={false} />
                  <button
                    onClick={() => handleUnsave(saved.job_id)}
                    className="absolute top-6 right-6 p-2 rounded-lg bg-error-50 dark:bg-error-900/20 text-error-500 hover:bg-error-100 dark:hover:bg-error-900/40 transition-colors"
                  >
                    <Heart className="w-5 h-5 fill-current" />
                  </button>
                </div>
              ) : null
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
