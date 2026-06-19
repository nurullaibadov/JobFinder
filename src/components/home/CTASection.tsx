import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Briefcase, Building2 } from 'lucide-react';
import { useLanguage, useAuth } from '../../contexts';
import { Button } from '../ui';

export function CTASection() {
  const { t } = useLanguage();
  const { user } = useAuth();

  return (
    <section className="py-20 bg-secondary-50 dark:bg-secondary-900/50">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Job Seeker CTA */}
          <div className="relative p-8 md:p-10 rounded-3xl bg-gradient-to-br from-primary-600 via-primary-500 to-primary-400 overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />

            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-white/20 text-white mb-6">
                <Briefcase className="w-7 h-7" />
              </div>
              <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
                Looking for a Job?
              </h3>
              <p className="text-white/80 mb-8 max-w-sm">
                Join thousands of job seekers who found their dream jobs through AZEJobs. Create your profile and start applying today.
              </p>
              <Link to={user ? '/dashboard' : '/register'}>
                <Button
                  variant="secondary"
                  className="bg-white text-primary-600 hover:bg-secondary-50 shadow-xl"
                  size="lg"
                >
                  {user ? t('dashboard') : t('getStarted')}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Employer CTA */}
          <div className="relative p-8 md:p-10 rounded-3xl bg-gradient-to-br from-secondary-800 via-secondary-700 to-secondary-600 dark:from-secondary-900 dark:via-secondary-800 dark:to-secondary-700 overflow-hidden group border border-secondary-200 dark:border-secondary-700">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-500/10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />

            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary-500/20 text-primary-400 mb-6">
                <Building2 className="w-7 h-7" />
              </div>
              <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
                Hiring Talent?
              </h3>
              <p className="text-secondary-300 mb-8 max-w-sm">
                Find the perfect candidates for your open positions. Post your job and reach thousands of qualified professionals.
              </p>
              <Link to={user ? '/employer/post-job' : '/register?role=employer'}>
                <Button
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                  size="lg"
                >
                  {t('postAJob')}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
