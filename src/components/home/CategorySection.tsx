import { Link } from 'react-router-dom';
import { Code, Megaphone, TrendingUp, Palette, LineChart, Heart, GraduationCap, Wrench, Users, Headphones, ArrowRight, Briefcase } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Badge } from '../ui';
import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Category } from '../../types';

const categoryIcons: Record<string, React.ReactNode> = {
  'Technology': <Code className="w-6 h-6" />,
  'Marketing': <Megaphone className="w-6 h-6" />,
  'Sales': <TrendingUp className="w-6 h-6" />,
  'Design': <Palette className="w-6 h-6" />,
  'Finance': <LineChart className="w-6 h-6" />,
  'Healthcare': <Heart className="w-6 h-6" />,
  'Education': <GraduationCap className="w-6 h-6" />,
  'Engineering': <Wrench className="w-6 h-6" />,
  'Human Resources': <Users className="w-6 h-6" />,
  'Customer Service': <Headphones className="w-6 h-6" />,
};

interface CategoryWithCount extends Category {
  job_count?: number;
}

export function CategorySection() {
  const { t } = useLanguage();
  const [categories, setCategories] = useState<CategoryWithCount[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data: categoriesData, error } = await supabase
          .from('categories')
          .select('*')
          .order('name');

        if (error) throw error;

        // Get job counts for each category
        const { data: jobsData } = await supabase
          .from('jobs')
          .select('category')
          .eq('status', 'active');

        const categoryCounts: Record<string, number> = {};
        if (jobsData) {
          jobsData.forEach(job => {
            categoryCounts[job.category] = (categoryCounts[job.category] || 0) + 1;
          });
        }

        const categoriesWithCounts = categoriesData?.map(cat => ({
          ...cat,
          job_count: categoryCounts[cat.name] || 0,
        })) || [];

        setCategories(categoriesWithCounts);
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const getGradientClass = (index: number): string => {
    const gradients = [
      'from-primary-500 to-primary-600',
      'from-success-500 to-success-600',
      'from-warning-500 to-warning-600',
      'from-accent-500 to-accent-600',
      'from-error-500 to-error-600',
      'from-primary-600 to-primary-700',
      'from-success-600 to-success-700',
      'from-warning-600 to-warning-700',
      'from-accent-600 to-accent-700',
      'from-error-600 to-error-700',
    ];
    return gradients[index % gradients.length];
  };

  return (
    <section className="py-20">
      <div className="container-custom">
        <div className="text-center mb-12">
          <Badge variant="primary" size="sm" className="mb-3">{t('browseByCategory')}</Badge>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary-900 dark:text-white mb-4">
            {t('browseByCategory')}
          </h2>
          <p className="text-secondary-600 dark:text-secondary-400 max-w-2xl mx-auto">
            Explore job opportunities across different industries and find the perfect role for your skills
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="animate-pulse bg-secondary-100 dark:bg-secondary-800 rounded-2xl h-40" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                to={`/jobs?category=${encodeURIComponent(category.name)}`}
                className="group animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="relative h-full p-6 rounded-2xl bg-white dark:bg-secondary-900 border border-secondary-200 dark:border-secondary-800 hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center">
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${getGradientClass(index)} text-white mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    {categoryIcons[category.name] || <Briefcase className="w-6 h-6" />}
                  </div>
                  <h3 className="font-semibold text-secondary-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-secondary-500">
                    {category.job_count || 0} jobs
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="text-center mt-10">
          <Link to="/jobs">
            <button className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 font-semibold hover:text-primary-700 dark:hover:text-primary-300 transition-colors group">
              View All Categories
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
