import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Clock,
  Building2,
  Briefcase,
  Heart,
  Share2,
  ArrowLeft,
  CheckCircle,
  Calendar,
  DollarSign,
  Users,
  Globe,
  Mail,
  ExternalLink,
} from 'lucide-react';
import { Layout } from '../components/layout';
import { Button, Badge, Card, Modal, LoadingSpinner } from '../components/ui';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Job } from '../types';

export function JobDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { user, profile } = useAuth();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [applying, setApplying] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [resumeUrl, setResumeUrl] = useState('');
  const [hasApplied, setHasApplied] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      if (!slug) return;
      try {
        const { data, error } = await supabase
          .from('jobs')
          .select('*, company:companies(*)')
          .eq('slug', slug)
          .single();

        if (error) throw error;
        setJob(data);

        // Increment views
        await supabase.rpc('increment', { table_name: 'jobs', column_name: 'views_count', id: data.id });

        // Check if saved
        if (user && profile) {
          const { data: savedData } = await supabase
            .from('saved_jobs')
            .select('id')
            .eq('job_id', data.id)
            .eq('user_id', profile.id)
            .single();
          setIsSaved(!!savedData);

          // Check if already applied
          const { data: appData } = await supabase
            .from('applications')
            .select('id')
            .eq('job_id', data.id)
            .eq('applicant_id', profile.id)
            .single();
          setHasApplied(!!appData);
        }
      } catch (error) {
        console.error('Error fetching job:', error);
        navigate('/jobs');
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [slug, user, profile, navigate]);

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

  const handleSaveToggle = async () => {
    if (!user || !profile || !job) return;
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
    }
  };

  const handleApply = async () => {
    if (!user || !profile || !job) return;
    setApplying(true);
    try {
      await supabase.from('applications').insert({
        job_id: job.id,
        applicant_id: profile.id,
        cover_letter: coverLetter,
        resume_url: resumeUrl || profile.resume_url,
      });
      setHasApplied(true);
      setShowApplyModal(false);
      // Update applications count
      await supabase.rpc('increment', { table_name: 'jobs', column_name: 'applications_count', id: job.id });
    } catch (error) {
      console.error('Error applying:', error);
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-screen">
          <LoadingSpinner size="lg" />
        </div>
      </Layout>
    );
  }

  if (!job) {
    return (
      <Layout>
        <div className="container-custom py-20 text-center">
          <h2 className="text-2xl font-bold mb-4">{t('noResults')}</h2>
          <Link to="/jobs">
            <Button>{t('jobs')}</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-secondary-50 dark:bg-secondary-900/30 min-h-screen">
        {/* Header */}
        <div className="bg-gradient-to-br from-primary-600 to-primary-700">
          <div className="container-custom py-12">
            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Jobs
            </Link>

            <div className="flex flex-col lg:flex-row lg:items-start gap-6">
              <div className="w-20 h-20 rounded-2xl bg-white flex items-center justify-center overflow-hidden">
                {job.company?.logo_url ? (
                  <img src={job.company.logo_url} alt={job.company.name} className="w-full h-full object-cover" />
                ) : (
                  <Building2 className="w-10 h-10 text-secondary-400" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  {job.is_urgent && <Badge variant="error">{t('urgent')}</Badge>}
                  {job.is_featured && <Badge variant="warning">{t('featured')}</Badge>}
                  <Badge variant="success">{t(job.job_type.replace('-', ''))}</Badge>
                </div>
                <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
                  {job.title}
                </h1>
                <Link
                  to={`/companies/${job.company_id}`}
                  className="text-lg text-white/80 hover:text-white transition-colors"
                >
                  {job.company?.name}
                </Link>
                <div className="flex flex-wrap items-center gap-4 mt-4 text-white/80">
                  <span className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {job.location || 'Remote'}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {getDaysAgo(job.created_at)}
                  </span>
                  <span className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    {job.applications_count} {t('applications')}
                  </span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                {hasApplied ? (
                  <Button variant="secondary" disabled className="bg-white text-primary-600">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Applied
                  </Button>
                ) : (
                  <Button
                    onClick={() => (user ? setShowApplyModal(true) : navigate('/login'))}
                    className="bg-white text-primary-600 hover:bg-secondary-50"
                  >
                    {t('apply')}
                  </Button>
                )}
                <Button
                  variant="outline"
                  onClick={handleSaveToggle}
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <Heart className={`w-4 h-4 mr-2 ${isSaved ? 'fill-current' : ''}`} />
                  {isSaved ? 'Saved' : t('saveJob')}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container-custom py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <Card className="p-6">
                <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">
                  {t('description')}
                </h2>
                <div className="prose prose-secondary dark:prose-invert max-w-none">
                  <p className="whitespace-pre-wrap text-secondary-600 dark:text-secondary-400">
                    {job.description}
                  </p>
                </div>
              </Card>

              {/* Requirements */}
              {job.requirements && job.requirements.length > 0 && (
                <Card className="p-6">
                  <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">
                    {t('requirements')}
                  </h2>
                  <ul className="space-y-3">
                    {job.requirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-success-500 mt-0.5 flex-shrink-0" />
                        <span className="text-secondary-600 dark:text-secondary-400">{req}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              )}

              {/* Benefits */}
              {job.benefits && job.benefits.length > 0 && (
                <Card className="p-6">
                  <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">
                    {t('benefits')}
                  </h2>
                  <ul className="space-y-3">
                    {job.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" />
                        <span className="text-secondary-600 dark:text-secondary-400">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              )}

              {/* Skills */}
              {job.skills && job.skills.length > 0 && (
                <Card className="p-6">
                  <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">
                    {t('skills')}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill, i) => (
                      <Badge key={i} variant="primary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Job Overview */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-6">
                  Job Overview
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-600">
                      <DollarSign className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-secondary-500">{t('salary')}</p>
                      <p className="font-semibold text-secondary-900 dark:text-white">
                        {getSalaryDisplay(job.salary_min, job.salary_max, job.salary_type)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-success-100 dark:bg-success-900/30 text-success-600">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-secondary-500">{t('jobType')}</p>
                      <p className="font-semibold text-secondary-900 dark:text-white capitalize">
                        {job.job_type.replace('-', ' ')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-warning-100 dark:bg-warning-900/30 text-warning-600">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-secondary-500">Location</p>
                      <p className="font-semibold text-secondary-900 dark:text-white">
                        {job.location || 'Remote'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-accent-100 dark:bg-accent-900/30 text-accent-600">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-secondary-500">{t('remoteType')}</p>
                      <p className="font-semibold text-secondary-900 dark:text-white capitalize">
                        {job.remote_type}
                      </p>
                    </div>
                  </div>
                  {job.experience_level && (
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-secondary-100 dark:bg-secondary-800 text-secondary-600">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm text-secondary-500">{t('experience')}</p>
                        <p className="font-semibold text-secondary-900 dark:text-white capitalize">
                          {job.experience_level}
                        </p>
                      </div>
                    </div>
                  )}
                  {job.application_deadline && (
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-error-100 dark:bg-error-900/30 text-error-600">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm text-secondary-500">{t('deadline')}</p>
                        <p className="font-semibold text-secondary-900 dark:text-white">
                          {new Date(job.application_deadline).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </Card>

              {/* Company Info */}
              {job.company && (
                <Card className="p-6">
                  <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-6">
                    {t('companyProfile')}
                  </h3>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-xl bg-secondary-100 dark:bg-secondary-800 flex items-center justify-center overflow-hidden">
                      {job.company.logo_url ? (
                        <img src={job.company.logo_url} alt={job.company.name} className="w-full h-full object-cover" />
                      ) : (
                        <Building2 className="w-7 h-7 text-secondary-400" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-semibold text-secondary-900 dark:text-white flex items-center gap-2">
                        {job.company.name}
                        {job.company.is_verified && <CheckCircle className="w-4 h-4 text-primary-500" />}
                      </h4>
                      {job.company.industry && (
                        <p className="text-sm text-secondary-500">{job.company.industry}</p>
                      )}
                    </div>
                  </div>
                  {job.company.description && (
                    <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-4">
                      {job.company.description.slice(0, 150)}...
                    </p>
                  )}
                  <Link to={`/companies/${job.company_id}`}>
                    <Button variant="outline" className="w-full">
                      View Company Profile
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </Card>
              )}

              {/* Report Issue */}
              <Card className="p-6">
                <p className="text-sm text-secondary-500 mb-3">
                  Spotted an issue with this job posting?
                </p>
                <Link to="/contact" className="text-sm text-primary-600 dark:text-primary-400 hover:underline">
                  Report it here
                </Link>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      <Modal
        isOpen={showApplyModal}
        onClose={() => setShowApplyModal(false)}
        title="Apply for this job"
        size="lg"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
              Cover Letter (Optional)
            </label>
            <textarea
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
              rows={6}
              placeholder="Why are you a great fit for this role?"
              className="w-full px-4 py-3 bg-secondary-50 dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700 rounded-xl text-secondary-900 dark:text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
              Resume URL (Optional)
            </label>
            <input
              type="url"
              value={resumeUrl}
              onChange={(e) => setResumeUrl(e.target.value)}
              placeholder={profile?.resume_url || 'Link to your resume'}
              className="w-full px-4 py-3 bg-secondary-50 dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700 rounded-xl text-secondary-900 dark:text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="secondary" onClick={() => setShowApplyModal(false)}>
              {t('cancel')}
            </Button>
            <Button onClick={handleApply} loading={applying}>
              {t('submit')}
            </Button>
          </div>
        </div>
      </Modal>
    </Layout>
  );
}
