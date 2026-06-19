import { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  Users,
  Briefcase,
  Building2,
  FileText,
  TrendingUp,
  Mail,
  BarChart3,
} from 'lucide-react';
import { DashboardLayout } from './DashboardLayout';
import { Card, Badge, Button, LoadingSpinner, Modal } from '../components/ui';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../lib/supabase';
import { Profile, Job, Company, ContactMessage } from '../types';

export function AdminPanel() {
  const { profile } = useAuth();
  const { t } = useLanguage();
  const [loading, setLoading] = useState(true);

  // Stats
  const [usersCount, setUsersCount] = useState(0);
  const [jobsCount, setJobsCount] = useState(0);
  const [companiesCount, setCompaniesCount] = useState(0);
  const [applicationsCount, setApplicationsCount] = useState(0);

  // Data for tabs
  const [users, setUsers] = useState<Profile[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  const [activeTab, setActiveTab] = useState('overview');
  const [selectedUser, setSelectedUser] = useState<Profile | null>(null);

  useEffect(() => {
    if (profile?.role !== 'admin') return;

    const fetchData = async () => {
      try {
        // Get counts
        const { count: users } = await supabase.from('profiles').select('*', { count: 'exact', head: true });
        const { count: jobs } = await supabase.from('jobs').select('*', { count: 'exact', head: true });
        const { count: companies } = await supabase.from('companies').select('*', { count: 'exact', head: true });
        const { count: applications } = await supabase.from('applications').select('*', { count: 'exact', head: true });

        setUsersCount(users || 0);
        setJobsCount(jobs || 0);
        setCompaniesCount(companies || 0);
        setApplicationsCount(applications || 0);

        // Get users
        const { data: usersData } = await supabase
          .from('profiles')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(10);
        setUsers(usersData || []);

        // Get jobs
        const { data: jobsData } = await supabase
          .from('jobs')
          .select('*, company:companies(*)')
          .order('created_at', { ascending: false })
          .limit(10);
        setJobs(jobsData || []);

        // Get companies
        const { data: companiesData } = await supabase
          .from('companies')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(10);
        setCompanies(companiesData || []);

        // Get messages
        const { data: messagesData } = await supabase
          .from('contact_messages')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(10);
        setMessages(messagesData || []);
      } catch (error) {
        console.error('Error fetching admin data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [profile]);

  const handleDeleteUser = async (userId: string) => {
    try {
      await supabase.from('profiles').delete().eq('id', userId);
      setUsers(users.filter((u) => u.id !== userId));
      setSelectedUser(null);
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  const handleToggleFeatured = async (jobId: string, isFeatured: boolean) => {
    try {
      await supabase
        .from('jobs')
        .update({ is_featured: !isFeatured, updated_at: new Date().toISOString() })
        .eq('id', jobId);
      setJobs(jobs.map((j) => (j.id === jobId ? { ...j, is_featured: !isFeatured } : j)));
    } catch (error) {
      console.error('Error updating job:', error);
    }
  };

  const handleVerifyCompany = async (companyId: string, isVerified: boolean) => {
    try {
      await supabase
        .from('companies')
        .update({ is_verified: !isVerified, updated_at: new Date().toISOString() })
        .eq('id', companyId);
      setCompanies(companies.map((c) => (c.id === companyId ? { ...c, is_verified: !isVerified } : c)));
    } catch (error) {
      console.error('Error updating company:', error);
    }
  };

  const handleMarkMessageRead = async (messageId: string) => {
    try {
      await supabase
        .from('contact_messages')
        .update({ is_read: true })
        .eq('id', messageId);
      setMessages(messages.map((m) => (m.id === messageId ? { ...m, is_read: true } : m)));
    } catch (error) {
      console.error('Error updating message:', error);
    }
  };

  if (loading) {
    return (
      <DashboardLayout role="admin">
        <div className="flex items-center justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      </DashboardLayout>
    );
  }

  const stats = [
    { label: 'Total Users', value: usersCount, icon: <Users className="w-5 h-5" />, color: 'primary' },
    { label: 'Active Jobs', value: jobsCount, icon: <Briefcase className="w-5 h-5" />, color: 'success' },
    { label: 'Companies', value: companiesCount, icon: <Building2 className="w-5 h-5" />, color: 'warning' },
    { label: 'Applications', value: applicationsCount, icon: <FileText className="w-5 h-5" />, color: 'accent' },
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'users', label: 'Users', icon: <Users className="w-4 h-4" /> },
    { id: 'jobs', label: 'Jobs', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'companies', label: 'Companies', icon: <Building2 className="w-4 h-4" /> },
    { id: 'messages', label: 'Messages', icon: <Mail className="w-4 h-4" /> },
  ];

  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-display font-bold text-secondary-900 dark:text-white mb-2">
            {t('adminPanel')}
          </h1>
          <p className="text-secondary-600 dark:text-secondary-400">
            Manage users, jobs, companies, and platform settings.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              <span className="ml-2">{tab.label}</span>
            </Button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <Card key={i} className="p-6">
                  <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg bg-${stat.color}-100 dark:bg-${stat.color}-900/30 text-${stat.color}-600 mb-3`}>
                    {stat.icon}
                  </div>
                  <p className="text-2xl font-bold text-secondary-900 dark:text-white">{stat.value}</p>
                  <p className="text-sm text-secondary-600 dark:text-secondary-400">{stat.label}</p>
                </Card>
              ))}
            </div>

            {/* Recent Activity */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
                Recent Activity
              </h2>
              <div className="space-y-3">
                {jobs.slice(0, 5).map((job) => (
                  <div key={job.id} className="flex items-center gap-4 p-3 bg-secondary-50 dark:bg-secondary-800 rounded-xl">
                    <div className="w-2 h-2 rounded-full bg-primary-500" />
                    <span className="text-sm text-secondary-600 dark:text-secondary-400">
                      New job posted: <span className="text-secondary-900 dark:text-white font-medium">{job.title}</span>
                    </span>
                    <span className="ml-auto text-xs text-secondary-400">
                      {new Date(job.created_at).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
              {t('users')}
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-sm text-secondary-500 border-b border-secondary-200 dark:border-secondary-800">
                    <th className="pb-3">User</th>
                    <th className="pb-3">Email</th>
                    <th className="pb-3">Role</th>
                    <th className="pb-3">Joined</th>
                    <th className="pb-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-secondary-200 dark:divide-secondary-800">
                  {users.map((user) => (
                    <tr key={user.id} className="text-sm">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 font-semibold">
                            {user.full_name?.charAt(0).toUpperCase() || 'U'}
                          </div>
                          <span className="font-medium text-secondary-900 dark:text-white">
                            {user.full_name || 'Unknown'}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 text-secondary-500">{user.email}</td>
                      <td className="py-4">
                        <Badge variant={user.role === 'admin' ? 'error' : user.role === 'employer' ? 'primary' : 'secondary'} className="capitalize">
                          {user.role}
                        </Badge>
                      </td>
                      <td className="py-4 text-secondary-500">
                        {new Date(user.created_at).toLocaleDateString()}
                      </td>
                      <td className="py-4">
                        <button
                          onClick={() => setSelectedUser(user)}
                          className="text-primary-600 hover:text-primary-700"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {/* Jobs Tab */}
        {activeTab === 'jobs' && (
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
              {t('manageJobs')}
            </h2>
            <div className="space-y-4">
              {jobs.map((job) => (
                <div key={job.id} className="flex items-center justify-between p-4 bg-secondary-50 dark:bg-secondary-800 rounded-xl">
                  <div>
                    <h3 className="font-medium text-secondary-900 dark:text-white">{job.title}</h3>
                    <p className="text-sm text-secondary-500">{job.company?.name}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge variant={job.status === 'active' ? 'success' : 'secondary'}>{job.status}</Badge>
                    <Button
                      variant={job.is_featured ? 'primary' : 'secondary'}
                      size="sm"
                      onClick={() => handleToggleFeatured(job.id, job.is_featured)}
                    >
                      {job.is_featured ? 'Featured' : 'Feature'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Companies Tab */}
        {activeTab === 'companies' && (
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
              {t('manageCompanies')}
            </h2>
            <div className="space-y-4">
              {companies.map((company) => (
                <div key={company.id} className="flex items-center justify-between p-4 bg-secondary-50 dark:bg-secondary-800 rounded-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white dark:bg-secondary-700 flex items-center justify-center overflow-hidden">
                      {company.logo_url ? (
                        <img src={company.logo_url} alt={company.name} className="w-full h-full object-cover" />
                      ) : (
                        <Building2 className="w-6 h-6 text-secondary-400" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-medium text-secondary-900 dark:text-white">{company.name}</h3>
                      <p className="text-sm text-secondary-500">{company.industry}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge variant={company.is_verified ? 'success' : 'secondary'}>
                      {company.is_verified ? 'Verified' : 'Not Verified'}
                    </Badge>
                    <Button
                      variant={company.is_verified ? 'secondary' : 'primary'}
                      size="sm"
                      onClick={() => handleVerifyCompany(company.id, company.is_verified)}
                    >
                      {company.is_verified ? 'Unverify' : 'Verify'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Messages Tab */}
        {activeTab === 'messages' && (
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
              Contact Messages
            </h2>
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`p-4 rounded-xl ${
                    message.is_read
                      ? 'bg-secondary-50 dark:bg-secondary-800'
                      : 'bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-medium text-secondary-900 dark:text-white">{message.name}</h3>
                      <p className="text-sm text-secondary-500">{message.email}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-secondary-400">
                        {new Date(message.created_at).toLocaleDateString()}
                      </span>
                      {!message.is_read && (
                        <Button size="sm" variant="secondary" onClick={() => handleMarkMessageRead(message.id)}>
                          Mark Read
                        </Button>
                      )}
                    </div>
                  </div>
                  {message.subject && (
                    <p className="font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                      {message.subject}
                    </p>
                  )}
                  <p className="text-secondary-600 dark:text-secondary-400">{message.message}</p>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* User Details Modal */}
        <Modal
          isOpen={!!selectedUser}
          onClose={() => setSelectedUser(null)}
          title="User Details"
        >
          {selectedUser && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 font-bold text-xl">
                  {selectedUser.full_name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                    {selectedUser.full_name || 'Unknown'}
                  </h3>
                  <p className="text-secondary-500">{selectedUser.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-secondary-500">Role:</span>
                  <Badge variant="primary" className="ml-2 capitalize">{selectedUser.role}</Badge>
                </div>
                <div>
                  <span className="text-secondary-500">Joined:</span>
                  <span className="ml-2 text-secondary-900 dark:text-white">
                    {new Date(selectedUser.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-secondary-200 dark:border-secondary-800">
                <Button variant="secondary" onClick={() => setSelectedUser(null)}>
                  {t('cancel')}
                </Button>
                <Button
                  variant="primary"
                  onClick={() => handleDeleteUser(selectedUser.id)}
                  className="bg-error-600 hover:bg-error-700"
                >
                  Delete User
                </Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </DashboardLayout>
  );
}
