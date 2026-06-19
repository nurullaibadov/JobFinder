import { Link } from 'react-router-dom';
import { Layout } from '../components/layout';
import { Button, Badge } from '../components/ui';
import { Users, Target, Shield, Zap, Heart, Globe } from 'lucide-react';

export function AboutPage() {
  return (
    <Layout>
      <div className="min-h-screen">
        {/* Hero */}
        <section className="relative py-20 bg-gradient-to-br from-primary-600 to-primary-800 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:48px_48px]" />
          <div className="container-custom relative z-10 text-center">
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30 mb-6">
              About Us
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
              Connecting Talent with Opportunity
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              AZEJobs is dedicated to helping job seekers find their dream careers and employers
              find the perfect talent to join their teams.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="py-20">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge variant="primary" className="mb-4">Our Mission</Badge>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary-900 dark:text-white mb-6">
                  Empowering Career Growth
                </h2>
                <p className="text-secondary-600 dark:text-secondary-400 mb-6">
                  At AZEJobs, we believe everyone deserves the opportunity to find meaningful work.
                  Our mission is to connect talented individuals with organizations that value their
                  skills and contributions.
                </p>
                <p className="text-secondary-600 dark:text-secondary-400 mb-8">
                  We use cutting-edge technology to match candidates with positions that align with
                  their expertise, goals, and values. Our platform makes the job search process
                  easier, faster, and more effective for everyone involved.
                </p>
                <Link to="/jobs">
                  <Button>
                    Explore Jobs
                  </Button>
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 bg-primary-100 dark:bg-primary-900/30 rounded-2xl">
                  <Users className="w-10 h-10 text-primary-600 mb-4" />
                  <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-2">10K+</h3>
                  <p className="text-secondary-600 dark:text-secondary-400">Job Seekers</p>
                </div>
                <div className="p-6 bg-success-100 dark:bg-success-900/30 rounded-2xl">
                  <Target className="w-10 h-10 text-success-600 mb-4" />
                  <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-2">500+</h3>
                  <p className="text-secondary-600 dark:text-secondary-400">Companies</p>
                </div>
                <div className="p-6 bg-warning-100 dark:bg-warning-900/30 rounded-2xl">
                  <Zap className="w-10 h-10 text-warning-600 mb-4" />
                  <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-2">2.5K+</h3>
                  <p className="text-secondary-600 dark:text-secondary-400">Active Jobs</p>
                </div>
                <div className="p-6 bg-accent-100 dark:bg-accent-900/30 rounded-2xl">
                  <Heart className="w-10 h-10 text-accent-600 mb-4" />
                  <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-2">5K+</h3>
                  <p className="text-secondary-600 dark:text-secondary-400">Successful Hires</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-secondary-50 dark:bg-secondary-900/30">
          <div className="container-custom">
            <div className="text-center mb-12">
              <Badge variant="accent" className="mb-4">Our Values</Badge>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary-900 dark:text-white mb-4">
                What Drives Us
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-secondary-900 p-8 rounded-2xl border border-secondary-200 dark:border-secondary-800">
                <div className="w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mb-6">
                  <Shield className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">Trust & Safety</h3>
                <p className="text-secondary-600 dark:text-secondary-400">
                  We verify all employers and job listings to ensure a safe, trustworthy platform
                  for job seekers.
                </p>
              </div>
              <div className="bg-white dark:bg-secondary-900 p-8 rounded-2xl border border-secondary-200 dark:border-secondary-800">
                <div className="w-14 h-14 rounded-xl bg-success-100 dark:bg-success-900/30 flex items-center justify-center mb-6">
                  <Users className="w-7 h-7 text-success-600" />
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">Community First</h3>
                <p className="text-secondary-600 dark:text-secondary-400">
                  We prioritize people over profit, focusing on meaningful connections and
                  long-term career success.
                </p>
              </div>
              <div className="bg-white dark:bg-secondary-900 p-8 rounded-2xl border border-secondary-200 dark:border-secondary-800">
                <div className="w-14 h-14 rounded-xl bg-warning-100 dark:bg-warning-900/30 flex items-center justify-center mb-6">
                  <Globe className="w-7 h-7 text-warning-600" />
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">Accessibility</h3>
                <p className="text-secondary-600 dark:text-secondary-400">
                  We make job opportunities accessible to everyone, regardless of location,
                  background, or experience level.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary-900 dark:text-white mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-lg text-secondary-600 dark:text-secondary-400 mb-8 max-w-2xl mx-auto">
              Join thousands of professionals who have found their dream jobs through AZEJobs.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/register">
                <Button size="lg">Get Started</Button>
              </Link>
              <Link to="/jobs">
                <Button variant="outline" size="lg">Browse Jobs</Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
