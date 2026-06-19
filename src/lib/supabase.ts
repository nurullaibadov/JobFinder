import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

export async function signUp(email: string, password: string, fullName: string, role: 'job_seeker' | 'employer' = 'job_seeker') {
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (authError) throw authError;
  if (!authData.user) throw new Error('Failed to create user');

  const { error: profileError } = await supabase.from('profiles').insert({
    id: authData.user.id,
    user_id: authData.user.id,
    email,
    full_name: fullName,
    role,
  });

  if (profileError) throw profileError;

  return authData;
}

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;
  return data;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getCurrentProfile() {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', user.id)
    .single();

  if (error) return null;
  return profile;
}

export async function updateProfile(id: string, updates: Partial<import('../types').Profile>) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function getJobs(filters?: Partial<import('../types').SearchFilters>) {
  let query = supabase
    .from('jobs')
    .select(`
      *,
      company:companies(*)
    `)
    .eq('status', 'active')
    .order('created_at', { ascending: false });

  if (filters?.query) {
    query = query.or(`title.ilike.%${filters.query}%,description.ilike.%${filters.query}%`);
  }
  if (filters?.location) {
    query = query.ilike('location', `%${filters.location}%`);
  }
  if (filters?.category) {
    query = query.eq('category', filters.category);
  }
  if (filters?.job_type) {
    query = query.eq('job_type', filters.job_type);
  }
  if (filters?.remote_type) {
    query = query.eq('remote_type', filters.remote_type);
  }
  if (filters?.experience_level) {
    query = query.eq('experience_level', filters.experience_level);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function getJobById(id: string) {
  const { data, error } = await supabase
    .from('jobs')
    .select(`
      *,
      company:companies(*)
    `)
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

export async function getJobBySlug(slug: string) {
  const { data, error } = await supabase
    .from('jobs')
    .select(`
      *,
      company:companies(*)
    `)
    .eq('slug', slug)
    .single();

  if (error) throw error;
  return data;
}

export async function createJob(job: Partial<import('../types').Job>) {
  const { data, error } = await supabase
    .from('jobs')
    .insert(job)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateJob(id: string, updates: Partial<import('../types').Job>) {
  const { data, error } = await supabase
    .from('jobs')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteJob(id: string) {
  const { error } = await supabase.from('jobs').delete().eq('id', id);
  if (error) throw error;
}

export async function getCompanies() {
  const { data, error } = await supabase
    .from('companies')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function getCompanyById(id: string) {
  const { data, error } = await supabase
    .from('companies')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

export async function createCompany(company: Partial<import('../types').Company>) {
  const { data, error } = await supabase
    .from('companies')
    .insert(company)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateCompany(id: string, updates: Partial<import('../types').Company>) {
  const { data, error } = await supabase
    .from('companies')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function getCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name');

  if (error) throw error;
  return data;
}

export async function getApplications(userId?: string, employerId?: string) {
  let query = supabase
    .from('applications')
    .select(`
      *,
      job:jobs(*, company:companies(*)),
      applicant:profiles(*)
    `);

  if (userId) {
    query = query.eq('applicant_id', userId);
  }

  const { data, error } = await query.order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function createApplication(application: Partial<import('../types').Application>) {
  const { data, error } = await supabase
    .from('applications')
    .insert(application)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateApplicationStatus(id: string, status: string, notes?: string) {
  const updates: Record<string, unknown> = { status, updated_at: new Date().toISOString() };
  if (notes) updates.notes = notes;

  const { data, error } = await supabase
    .from('applications')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function getSavedJobs(userId: string) {
  const { data, error } = await supabase
    .from('saved_jobs')
    .select(`
      *,
      job:jobs(*, company:companies(*))
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function saveJob(jobId: string, userId: string) {
  const { data, error } = await supabase
    .from('saved_jobs')
    .insert({ job_id: jobId, user_id: userId })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function unsaveJob(jobId: string, userId: string) {
  const { error } = await supabase
    .from('saved_jobs')
    .delete()
    .eq('job_id', jobId)
    .eq('user_id', userId);

  if (error) throw error;
}

export async function isJobSaved(jobId: string, userId: string) {
  const { data, error } = await supabase
    .from('saved_jobs')
    .select('id')
    .eq('job_id', jobId)
    .eq('user_id', userId)
    .single();

  if (error && error.code !== 'PGRST116') throw error;
  return !!data;
}

export async function incrementJobViews(id: string) {
  const { error } = await supabase.rpc('increment_job_views', { job_id: id });
  if (error) {
    await supabase
      .from('jobs')
      .update({ views_count: supabase.rpc('increment', { x: 1 }) })
      .eq('id', id);
  }
}
