export interface Profile {
  id: string;
  user_id?: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  phone: string | null;
  location: string | null;
  bio: string | null;
  resume_url: string | null;
  linkedin_url: string | null;
  website_url: string | null;
  role: 'job_seeker' | 'employer' | 'admin';
  company_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Company {
  id: string;
  name: string;
  logo_url: string | null;
  cover_url: string | null;
  description: string | null;
  industry: string | null;
  company_size: string | null;
  founded_year: number | null;
  website_url: string | null;
  location: string | null;
  email: string | null;
  phone: string | null;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface Job {
  id: string;
  title: string;
  slug: string;
  description: string;
  requirements: string[];
  benefits: string[];
  salary_min: number | null;
  salary_max: number | null;
  salary_type: 'hourly' | 'monthly' | 'yearly';
  currency: string;
  job_type: 'full-time' | 'part-time' | 'contract' | 'freelance' | 'internship';
  remote_type: 'onsite' | 'remote' | 'hybrid';
  location: string | null;
  category: string;
  skills: string[];
  experience_level: 'entry' | 'mid' | 'senior' | 'lead' | 'executive' | null;
  education_level: string | null;
  vacancies: number;
  company_id: string;
  posted_by: string;
  status: 'draft' | 'active' | 'paused' | 'closed' | 'filled';
  application_deadline: string | null;
  is_featured: boolean;
  is_urgent: boolean;
  views_count: number;
  applications_count: number;
  created_at: string;
  updated_at: string;
  published_at: string | null;
  company?: Company;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
  description: string | null;
  parent_id: string | null;
  created_at: string;
}

export interface Application {
  id: string;
  job_id: string;
  applicant_id: string;
  cover_letter: string | null;
  resume_url: string | null;
  status: 'pending' | 'reviewing' | 'shortlisted' | 'interviewed' | 'offered' | 'hired' | 'rejected' | 'withdrawn';
  notes: string | null;
  expected_salary: number | null;
  availability_date: string | null;
  created_at: string;
  updated_at: string;
  job?: Job;
  applicant?: Profile;
}

export interface SavedJob {
  id: string;
  job_id: string;
  user_id: string;
  created_at: string;
  job?: Job;
}

export interface JobAlert {
  id: string;
  user_id: string;
  keywords: string[];
  location: string | null;
  category: string | null;
  job_type: string | null;
  salary_min: number | null;
  remote_type: string | null;
  frequency: 'instant' | 'daily' | 'weekly';
  is_active: boolean;
  created_at: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_image_url: string | null;
  author_id: string | null;
  category: string | null;
  tags: string[];
  status: 'draft' | 'published' | 'archived';
  views_count: number;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
}

export type Language = 'en' | 'az' | 'ru';

export interface Translation {
  [key: string]: {
    en: string;
    az: string;
    ru: string;
  };
}

export interface SearchFilters {
  query: string;
  location: string;
  category: string;
  job_type: string;
  remote_type: string;
  experience_level: string;
  salary_min: number | null;
  salary_max: number | null;
}
