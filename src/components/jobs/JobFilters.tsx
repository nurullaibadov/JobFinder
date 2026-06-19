import { useState, useEffect, useRef } from 'react';
import { Search, MapPin, ChevronDown, X, SlidersHorizontal } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button, Input, Badge } from '../ui';
import { supabase } from '../../lib/supabase';

interface JobFiltersProps {
  filters: {
    query: string;
    location: string;
    category: string;
    job_type: string;
    remote_type: string;
    experience_level: string;
  };
  onFilterChange: (filters: JobFiltersProps['filters']) => void;
}

export function JobFilters({ filters, onFilterChange }: JobFiltersProps) {
  const { t } = useLanguage();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [categories, setCategories] = useState<{ name: string }[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const fetchCategories = async () => {
      const { data } = await supabase.from('categories').select('name').order('name');
      setCategories(data || []);
    };
    fetchCategories();
  }, []);

  const jobTypes = [
    { value: 'full-time', label: t('fullTime') },
    { value: 'part-time', label: t('partTime') },
    { value: 'contract', label: t('contract') },
    { value: 'freelance', label: t('freelance') },
    { value: 'internship', label: t('internship') },
  ];

  const remoteTypes = [
    { value: 'onsite', label: t('onsite') },
    { value: 'remote', label: t('remote') },
    { value: 'hybrid', label: t('hybrid') },
  ];

  const experienceLevels = [
    { value: 'entry', label: t('entry') },
    { value: 'mid', label: t('mid') },
    { value: 'senior', label: t('senior') },
    { value: 'lead', label: t('lead') },
    { value: 'executive', label: t('executive') },
  ];

  const handleChange = (key: string, value: string) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    onFilterChange({
      query: '',
      location: '',
      category: '',
      job_type: '',
      remote_type: '',
      experience_level: '',
    });
  };

  const activeFiltersCount = Object.values(filters).filter((v) => v).length;

  return (
    <>
      {/* Mobile Toggle */}
      <div className="lg:hidden mb-4">
        <Button
          variant="secondary"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="w-full justify-between"
        >
          <span className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4" />
            Filters
            {activeFiltersCount > 0 && (
              <Badge variant="primary" size="sm">{activeFiltersCount}</Badge>
            )}
          </span>
          <ChevronDown className={`w-4 h-4 transition-transform ${isMobileOpen ? 'rotate-180' : ''}`} />
        </Button>
      </div>

      {/* Filters Panel */}
      <div className={`${isMobileOpen ? 'block' : 'hidden'} lg:block`}>
        <div className="bg-white dark:bg-secondary-900 rounded-2xl border border-secondary-200 dark:border-secondary-800 p-6 sticky top-24">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-secondary-900 dark:text-white">{t('searchJobs')}</h3>
            {activeFiltersCount > 0 && (
              <button
                onClick={clearFilters}
                className="text-sm text-primary-600 dark:text-primary-400 hover:underline"
              >
                Clear all
              </button>
            )}
          </div>

          {/* Search */}
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
              <input
                type="text"
                value={filters.query}
                onChange={(e) => handleChange('query', e.target.value)}
                placeholder={t('searchPlaceholder')}
                className="w-full pl-12 pr-4 py-3 bg-secondary-50 dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700 rounded-xl text-secondary-900 dark:text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
              <input
                type="text"
                value={filters.location}
                onChange={(e) => handleChange('location', e.target.value)}
                placeholder={t('locationPlaceholder')}
                className="w-full pl-12 pr-4 py-3 bg-secondary-50 dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700 rounded-xl text-secondary-900 dark:text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                {t('category')}
              </label>
              <select
                value={filters.category}
                onChange={(e) => handleChange('category', e.target.value)}
                className="w-full px-4 py-3 bg-secondary-50 dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700 rounded-xl text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
              >
                <option value="">{t('allCategories')}</option>
                {categories.map((cat) => (
                  <option key={cat.name} value={cat.name}>{cat.name}</option>
                ))}
              </select>
            </div>

            {/* Job Type */}
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                {t('jobType')}
              </label>
              <select
                value={filters.job_type}
                onChange={(e) => handleChange('job_type', e.target.value)}
                className="w-full px-4 py-3 bg-secondary-50 dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700 rounded-xl text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
              >
                <option value="">All Types</option>
                {jobTypes.map((type) => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
            </div>

            {/* Remote Type */}
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                {t('remoteType')}
              </label>
              <select
                value={filters.remote_type}
                onChange={(e) => handleChange('remote_type', e.target.value)}
                className="w-full px-4 py-3 bg-secondary-50 dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700 rounded-xl text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
              >
                <option value="">All</option>
                {remoteTypes.map((type) => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
            </div>

            {/* Experience Level */}
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                {t('experience')}
              </label>
              <select
                value={filters.experience_level}
                onChange={(e) => handleChange('experience_level', e.target.value)}
                className="w-full px-4 py-3 bg-secondary-50 dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700 rounded-xl text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
              >
                <option value="">All Levels</option>
                {experienceLevels.map((level) => (
                  <option key={level.value} value={level.value}>{level.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
