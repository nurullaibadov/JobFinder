import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Layout } from '../components/layout';
import { JobFilters, JobCard } from '../components/jobs';
import { LoadingSpinner, Badge } from '../components/ui';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../lib/supabase';
import { Job } from '../types';

export function JobsPage() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('created_at');
  const itemsPerPage = 12;

  const filters = {
    query: searchParams.get('q') || '',
    location: searchParams.get('location') || '',
    category: searchParams.get('category') || '',
    job_type: searchParams.get('job_type') || '',
    remote_type: searchParams.get('remote_type') || '',
    experience_level: searchParams.get('experience_level') || '',
  };

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      try {
        let query = supabase
          .from('jobs')
          .select('*, company:companies(*)', { count: 'exact' })
          .eq('status', 'active')
          .order(sortBy, { ascending: sortBy !== 'created_at' })
          .range((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage - 1);

        if (filters.query) {
          query = query.or(`title.ilike.%${filters.query}%,description.ilike.%${filters.query}%`);
        }
        if (filters.location) {
          query = query.ilike('location', `%${filters.location}%`);
        }
        if (filters.category) {
          query = query.eq('category', filters.category);
        }
        if (filters.job_type) {
          query = query.eq('job_type', filters.job_type);
        }
        if (filters.remote_type) {
          query = query.eq('remote_type', filters.remote_type);
        }
        if (filters.experience_level) {
          query = query.eq('experience_level', filters.experience_level);
        }

        const { data, count, error } = await query;
        if (error) throw error;
        setJobs(data || []);
        setTotalCount(count || 0);
      } catch (error) {
        console.error('Error fetching jobs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [filters, currentPage, sortBy]);

  const handleFilterChange = (newFilters: typeof filters) => {
    const params = new URLSearchParams();
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    setSearchParams(params);
    setCurrentPage(1);
  };

  const totalPages = Math.ceil(totalCount / itemsPerPage);

  return (
    <Layout>
      <div className="bg-secondary-50 dark:bg-secondary-900/30 min-h-screen pt-8">
        <div className="container-custom py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-secondary-900 dark:text-white mb-2">
              {t('jobs')}
            </h1>
            <p className="text-secondary-600 dark:text-secondary-400">
              Discover your next career opportunity from {totalCount} active listings
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <JobFilters filters={filters} onFilterChange={handleFilterChange} />
            </div>

            {/* Job Listings */}
            <div className="lg:col-span-3">
              {/* Sort & Results Count */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <p className="text-secondary-600 dark:text-secondary-400">
                  Showing {jobs.length} of {totalCount} jobs
                </p>
                <div className="flex items-center gap-2">
                  <label className="text-sm text-secondary-500">Sort by:</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-2 bg-white dark:bg-secondary-900 border border-secondary-200 dark:border-secondary-700 rounded-lg text-secondary-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="created_at">Newest First</option>
                    <option value="salary_max">Highest Salary</option>
                    <option value="applications_count">Most Popular</option>
                  </select>
                </div>
              </div>

              {/* Jobs Grid */}
              {loading ? (
                <div className="flex items-center justify-center py-20">
                  <LoadingSpinner size="lg" />
                </div>
              ) : jobs.length === 0 ? (
                <div className="text-center py-20 bg-white dark:bg-secondary-900 rounded-2xl border border-secondary-200 dark:border-secondary-800">
                  <p className="text-secondary-500 text-lg">{t('noResults')}</p>
                  <p className="text-secondary-400 mt-2">Try adjusting your filters</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {jobs.map((job) => (
                    <JobCard key={job.id} job={job} />
                  ))}
                </div>
              )}

              {/* Pagination */}
              {!loading && totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 rounded-lg bg-white dark:bg-secondary-900 border border-secondary-200 dark:border-secondary-700 text-secondary-600 dark:text-secondary-400 hover:bg-secondary-50 dark:hover:bg-secondary-800 disabled:opacity-50 transition-colors"
                  >
                    Previous
                  </button>
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) pageNum = i + 1;
                    else if (currentPage <= 3) pageNum = i + 1;
                    else if (currentPage >= totalPages - 2) pageNum = totalPages - 4 + i;
                    else pageNum = currentPage - 2 + i;
                    return pageNum;
                  }).map((pageNum) => (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-10 h-10 rounded-lg transition-colors ${
                        currentPage === pageNum
                          ? 'bg-primary-600 text-white'
                          : 'bg-white dark:bg-secondary-900 border border-secondary-200 dark:border-secondary-700 text-secondary-600 dark:text-secondary-400 hover:bg-secondary-50 dark:hover:bg-secondary-800'
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 rounded-lg bg-white dark:bg-secondary-900 border border-secondary-200 dark:border-secondary-700 text-secondary-600 dark:text-secondary-400 hover:bg-secondary-50 dark:hover:bg-secondary-800 disabled:opacity-50 transition-colors"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
