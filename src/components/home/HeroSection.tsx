import { Link } from 'react-router-dom';
import { Search, MapPin, ArrowRight, Sparkles, Briefcase, Users, Building2 } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button, Badge } from '../ui';
import { useState } from 'react';

export function HeroSection() {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (location) params.set('location', location);
    window.location.href = `/jobs?${params.toString()}`;
  };

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-secondary-950 dark:via-secondary-900 dark:to-primary-950" />

      {/* Animated Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute top-1/2 -left-20 w-72 h-72 bg-primary-400/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-0 right-1/3 w-64 h-64 bg-secondary-400/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="container-custom relative z-10 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4" />
            <span>Trusted by 10,000+ job seekers</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-secondary-900 dark:text-white mb-6 animate-slide-up">
            {t('heroTitle')}
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-secondary-600 dark:text-secondary-400 mb-12 max-w-2xl mx-auto animate-slide-up animate-delay-100">
            {t('heroSubtitle')}
          </p>

          {/* Search Box */}
          <div className="bg-white dark:bg-secondary-900 rounded-2xl shadow-2xl shadow-primary-500/10 p-3 max-w-3xl mx-auto animate-slide-up animate-delay-200">
            <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('searchPlaceholder')}
                  className="w-full pl-12 pr-4 py-4 bg-secondary-50 dark:bg-secondary-800 rounded-xl text-secondary-900 dark:text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div className="md:w-64 relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder={t('locationPlaceholder')}
                  className="w-full pl-12 pr-4 py-4 bg-secondary-50 dark:bg-secondary-800 rounded-xl text-secondary-900 dark:text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <Button type="submit" className="md:w-auto px-8">
                {t('findJobs')}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </form>
          </div>

          {/* Popular Searches */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm text-secondary-500 dark:text-secondary-400">
            <span>Popular:</span>
            <Link to="/jobs?category=technology" className="px-3 py-1 rounded-full bg-secondary-100 dark:bg-secondary-800 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 transition-colors">
              Technology
            </Link>
            <Link to="/jobs?type=remote" className="px-3 py-1 rounded-full bg-secondary-100 dark:bg-secondary-800 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 transition-colors">
              Remote
            </Link>
            <Link to="/jobs?category=marketing" className="px-3 py-1 rounded-full bg-secondary-100 dark:bg-secondary-800 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 transition-colors">
              Marketing
            </Link>
            <Link to="/jobs?category=design" className="px-3 py-1 rounded-full bg-secondary-100 dark:bg-secondary-800 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 transition-colors">
              Design
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto animate-fade-in animate-delay-300">
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 mx-auto mb-3">
                <Briefcase className="w-6 h-6" />
              </div>
              <p className="text-3xl font-bold text-secondary-900 dark:text-white">2,500+</p>
              <p className="text-sm text-secondary-500">{t('activeJobs')}</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-success-100 dark:bg-success-900/30 text-success-600 mx-auto mb-3">
                <Building2 className="w-6 h-6" />
              </div>
              <p className="text-3xl font-bold text-secondary-900 dark:text-white">500+</p>
              <p className="text-sm text-secondary-500">{t('companies')}</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent-100 dark:bg-accent-900/30 text-accent-600 mx-auto mb-3">
                <Users className="w-6 h-6" />
              </div>
              <p className="text-3xl font-bold text-secondary-900 dark:text-white">10,000+</p>
              <p className="text-sm text-secondary-500">{t('jobSeekers')}</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-warning-100 dark:bg-warning-900/30 text-warning-600 mx-auto mb-3">
                <Sparkles className="w-6 h-6" />
              </div>
              <p className="text-3xl font-bold text-secondary-900 dark:text-white">5,000+</p>
              <p className="text-sm text-secondary-500">{t('successfulHires')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
