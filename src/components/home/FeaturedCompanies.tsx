import { Link } from 'react-router-dom';
import { ArrowRight, Building2, MapPin, Briefcase, CheckCircle } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button, Card, Badge } from '../ui';
import { Company } from '../../types';
import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';

export function FeaturedCompanies() {
  const { t } = useLanguage();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const { data, error } = await supabase
          .from('companies')
          .select('*')
          .eq('is_verified', true)
          .order('created_at', { ascending: false })
          .limit(8);

        if (error) throw error;
        setCompanies(data || []);
      } catch (error) {
        console.error('Error fetching companies:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  return (
    <section className="py-20 bg-secondary-50 dark:bg-secondary-900/50">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <Badge variant="success" size="sm" className="mb-3">{t('featuredCompanies')}</Badge>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary-900 dark:text-white">
              {t('featuredCompanies')}
            </h2>
            <p className="mt-3 text-secondary-600 dark:text-secondary-400">
              Discover top employers and find your dream workplace
            </p>
          </div>
          <Link to="/companies">
            <Button variant="outline">
              {t('viewAll')}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse bg-white dark:bg-secondary-900 rounded-2xl p-6 border border-secondary-200 dark:border-secondary-800">
                <div className="w-20 h-20 bg-secondary-200 dark:bg-secondary-800 rounded-xl mx-auto mb-4" />
                <div className="h-4 bg-secondary-200 dark:bg-secondary-800 rounded w-3/4 mx-auto" />
              </div>
            ))}
          </div>
        ) : companies.length === 0 ? (
          <div className="text-center py-12">
            <Building2 className="w-16 h-16 text-secondary-300 mx-auto mb-4" />
            <p className="text-secondary-500">{t('noResults')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {companies.map((company, index) => (
              <Link
                key={company.id}
                to={`/companies/${company.id}`}
                className="block animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Card hover className="p-6 text-center">
                  <div className="w-20 h-20 rounded-xl bg-secondary-100 dark:bg-secondary-800 flex items-center justify-center mx-auto mb-4 overflow-hidden">
                    {company.logo_url ? (
                      <img
                        src={company.logo_url}
                        alt={company.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Building2 className="w-10 h-10 text-secondary-400" />
                    )}
                  </div>
                  <h3 className="font-semibold text-secondary-900 dark:text-white mb-1 flex items-center justify-center gap-1">
                    {company.name}
                    {company.is_verified && (
                      <CheckCircle className="w-4 h-4 text-primary-500" />
                    )}
                  </h3>
                  {company.industry && (
                    <p className="text-sm text-secondary-500 mb-2">{company.industry}</p>
                  )}
                  {company.location && (
                    <div className="flex items-center justify-center gap-1 text-xs text-secondary-400">
                      <MapPin className="w-3 h-3" />
                      {company.location}
                    </div>
                  )}
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
