import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Building2, MapPin, Briefcase, CheckCircle, Search } from 'lucide-react';
import { Layout } from '../components/layout';
import { Card, Badge, Button, LoadingSpinner } from '../components/ui';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../lib/supabase';
import { Company } from '../types';

export function CompaniesPage() {
  const { t } = useLanguage();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    const fetchCompanies = async () => {
      setLoading(true);
      try {
        let query = supabase
          .from('companies')
          .select('*', { count: 'exact' })
          .order('created_at', { ascending: false });

        if (searchQuery) {
          query = query.ilike('name', `%${searchQuery}%`);
        }

        const { data, count, error } = await query;
        if (error) throw error;
        setCompanies(data || []);
        setTotalCount(count || 0);
      } catch (error) {
        console.error('Error fetching companies:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, [searchQuery]);

  return (
    <Layout>
      <div className="bg-secondary-50 dark:bg-secondary-900/30 min-h-screen pt-8">
        <div className="container-custom py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-secondary-900 dark:text-white mb-2">
              {t('companies')}
            </h1>
            <p className="text-secondary-600 dark:text-secondary-400">
              Discover {totalCount} companies hiring on AZEJobs
            </p>
          </div>

          {/* Search */}
          <div className="mb-8">
            <div className="relative max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search companies..."
                className="w-full pl-12 pr-4 py-3 bg-white dark:bg-secondary-900 border border-secondary-200 dark:border-secondary-700 rounded-xl text-secondary-900 dark:text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          {/* Companies Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <LoadingSpinner size="lg" />
            </div>
          ) : companies.length === 0 ? (
            <div className="text-center py-20 bg-white dark:bg-secondary-900 rounded-2xl border border-secondary-200 dark:border-secondary-800">
              <Building2 className="w-16 h-16 text-secondary-300 mx-auto mb-4" />
              <p className="text-secondary-500 text-lg">{t('noResults')}</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {companies.map((company) => (
                <Link key={company.id} to={`/companies/${company.id}`}>
                  <Card hover className="h-full">
                    <div className="p-6">
                      {/* Logo */}
                      <div className="w-20 h-20 rounded-2xl bg-secondary-100 dark:bg-secondary-800 flex items-center justify-center mx-auto mb-4 overflow-hidden">
                        {company.logo_url ? (
                          <img src={company.logo_url} alt={company.name} className="w-full h-full object-cover" />
                        ) : (
                          <Building2 className="w-10 h-10 text-secondary-400" />
                        )}
                      </div>

                      {/* Name */}
                      <h3 className="text-xl font-semibold text-secondary-900 dark:text-white text-center mb-2 flex items-center justify-center gap-2">
                        {company.name}
                        {company.is_verified && (
                          <CheckCircle className="w-5 h-5 text-primary-500" />
                        )}
                      </h3>

                      {/* Industry */}
                      {company.industry && (
                        <p className="text-sm text-secondary-500 text-center mb-3">
                          {company.industry}
                        </p>
                      )}

                      {/* Location */}
                      {company.location && (
                        <div className="flex items-center justify-center gap-1 text-sm text-secondary-500 mb-4">
                          <MapPin className="w-4 h-4" />
                          {company.location}
                        </div>
                      )}

                      {/* Description */}
                      {company.description && (
                        <p className="text-sm text-secondary-600 dark:text-secondary-400 text-center line-clamp-2 mb-4">
                          {company.description}
                        </p>
                      )}

                      {/* Stats */}
                      <div className="flex items-center justify-center gap-4 pt-4 border-t border-secondary-200 dark:border-secondary-800">
                        <div className="text-center">
                          <p className="font-semibold text-secondary-900 dark:text-white">
                            {company.company_size || 'N/A'}
                          </p>
                          <p className="text-xs text-secondary-500">Employees</p>
                        </div>
                        {company.founded_year && (
                          <div className="text-center">
                            <p className="font-semibold text-secondary-900 dark:text-white">
                              {company.founded_year}
                            </p>
                            <p className="text-xs text-secondary-500">Founded</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
