import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Building2,
  MapPin,
  Globe,
  Mail,
  Phone,
  Calendar,
  ExternalLink,
  CheckCircle,
  ArrowLeft,
  Briefcase,
} from 'lucide-react';
import { Layout } from '../components/layout';
import { JobCard } from '../components/jobs';
import { Button, Badge, Card, LoadingSpinner } from '../components/ui';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../lib/supabase';
import { Company, Job } from '../types';

export function CompanyDetailPage() {
  const { id } = useParams();
  const { t } = useLanguage();
  const [company, setCompany] = useState<Company | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompany = async () => {
      if (!id) return;
      try {
        const { data: companyData, error: companyError } = await supabase
          .from('companies')
          .select('*')
          .eq('id', id)
          .single();

        if (companyError) throw companyError;
        setCompany(companyData);

        const { data: jobsData } = await supabase
          .from('jobs')
          .select('*, company:companies(*)')
          .eq('company_id', id)
          .eq('status', 'active')
          .order('created_at', { ascending: false })
          .limit(6);

        setJobs(jobsData || []);
      } catch (error) {
        console.error('Error fetching company:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCompany();
  }, [id]);

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-screen">
          <LoadingSpinner size="lg" />
        </div>
      </Layout>
    );
  }

  if (!company) {
    return (
      <Layout>
        <div className="container-custom py-20 text-center">
          <h2 className="text-2xl font-bold mb-4">Company not found</h2>
          <Link to="/companies">
            <Button>{t('companies')}</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen">
        {/* Header */}
        <div className="relative bg-gradient-to-br from-primary-600 to-primary-800 overflow-hidden">
          {/* Cover Image */}
          {company.cover_url && (
            <div
              className="absolute inset-0 bg-cover bg-center opacity-30"
              style={{ backgroundImage: `url(${company.cover_url})` }}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary-900/50" />

          <div className="container-custom relative z-10 py-16">
            <Link
              to="/companies"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Companies
            </Link>

            <div className="flex flex-col lg:flex-row lg:items-end gap-6">
              {/* Logo */}
              <div className="w-32 h-32 rounded-2xl bg-white flex items-center justify-center overflow-hidden shadow-2xl">
                {company.logo_url ? (
                  <img src={company.logo_url} alt={company.name} className="w-full h-full object-cover" />
                ) : (
                  <Building2 className="w-16 h-16 text-secondary-400" />
                )}
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl md:text-4xl font-display font-bold text-white">
                    {company.name}
                  </h1>
                  {company.is_verified && (
                    <Badge variant="success" className="bg-white/20 text-white border-white/30">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      {t('verify')}
                    </Badge>
                  )}
                </div>
                {company.industry && (
                  <p className="text-xl text-white/80">{company.industry}</p>
                )}
                {company.location && (
                  <div className="flex items-center gap-2 mt-2 text-white/70">
                    <MapPin className="w-4 h-4" />
                    {company.location}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-3">
                {company.website_url && (
                  <a
                    href={company.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="secondary"
                      className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                    >
                      <Globe className="w-4 h-4 mr-2" />
                      Website
                      <ExternalLink className="w-3 h-3 ml-2" />
                    </Button>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container-custom py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* About */}
              {company.description && (
                <Card className="p-6">
                  <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">
                    About {company.name}
                  </h2>
                  <p className="text-secondary-600 dark:text-secondary-400 whitespace-pre-wrap">
                    {company.description}
                  </p>
                </Card>
              )}

              {/* Jobs */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">
                    Open Positions ({jobs.length})
                  </h2>
                  <Link to={`/jobs?company=${company.id}`}>
                    <Button variant="outline" size="sm">
                      View All Jobs
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
                {jobs.length === 0 ? (
                  <Card className="p-8 text-center">
                    <Briefcase className="w-12 h-12 text-secondary-300 mx-auto mb-3" />
                    <p className="text-secondary-500">No open positions at the moment</p>
                  </Card>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    {jobs.map((job) => (
                      <JobCard key={job.id} job={job} showActions={false} />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Company Info */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-6">
                  Company Details
                </h3>
                <div className="space-y-4">
                  {company.industry && (
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-600">
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm text-secondary-500">{t('industry')}</p>
                        <p className="font-semibold text-secondary-900 dark:text-white">
                          {company.industry}
                        </p>
                      </div>
                    </div>
                  )}
                  {company.company_size && (
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-success-100 dark:bg-success-900/30 text-success-600">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm text-secondary-500">{t('companySize')}</p>
                        <p className="font-semibold text-secondary-900 dark:text-white">
                          {company.company_size}
                        </p>
                      </div>
                    </div>
                  )}
                  {company.founded_year && (
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-warning-100 dark:bg-warning-900/30 text-warning-600">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm text-secondary-500">{t('founded')}</p>
                        <p className="font-semibold text-secondary-900 dark:text-white">
                          {company.founded_year}
                        </p>
                      </div>
                    </div>
                  )}
                  {company.location && (
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-accent-100 dark:bg-accent-900/30 text-accent-600">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm text-secondary-500">{t('location')}</p>
                        <p className="font-semibold text-secondary-900 dark:text-white">
                          {company.location}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </Card>

              {/* Contact */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-6">
                  Contact Information
                </h3>
                <div className="space-y-3">
                  {company.email && (
                    <a
                      href={`mailto:${company.email}`}
                      className="flex items-center gap-3 p-3 rounded-lg bg-secondary-50 dark:bg-secondary-800 text-secondary-600 dark:text-secondary-400 hover:text-primary-600 transition-colors"
                    >
                      <Mail className="w-5 h-5" />
                      {company.email}
                    </a>
                  )}
                  {company.phone && (
                    <a
                      href={`tel:${company.phone}`}
                      className="flex items-center gap-3 p-3 rounded-lg bg-secondary-50 dark:bg-secondary-800 text-secondary-600 dark:text-secondary-400 hover:text-primary-600 transition-colors"
                    >
                      <Phone className="w-5 h-5" />
                      {company.phone}
                    </a>
                  )}
                  {company.website_url && (
                    <a
                      href={company.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-lg bg-secondary-50 dark:bg-secondary-800 text-secondary-600 dark:text-secondary-400 hover:text-primary-600 transition-colors"
                    >
                      <Globe className="w-5 h-5" />
                      Visit Website
                      <ExternalLink className="w-4 h-4 ml-auto" />
                    </a>
                  )}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
