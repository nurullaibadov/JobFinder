import { Link } from 'react-router-dom';
import {
  Briefcase,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Github,
  ArrowRight,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button, Input } from '../ui';

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { to: '/jobs', label: t('jobs') },
    { to: '/companies', label: t('companies') },
    { to: '/about', label: t('about') },
    { to: '/contact', label: t('contact') },
  ];

  const jobLinks = [
    { to: '/jobs?type=remote', label: 'Remote Jobs' },
    { to: '/jobs?type=full-time', label: 'Full-time Jobs' },
    { to: '/jobs?type=part-time', label: 'Part-time Jobs' },
    { to: '/jobs?category=technology', label: 'Tech Jobs' },
  ];

  const employerLinks = [
    { to: '/register?role=employer', label: 'Post a Job' },
    { to: '/companies', label: 'Browse Companies' },
    { to: '/pricing', label: 'Pricing' },
    { to: '/resources', label: 'Resources' },
  ];

  return (
    <footer className="bg-secondary-950 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-secondary-800">
        <div className="container-custom py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-display font-bold mb-3">Stay Updated</h3>
            <p className="text-secondary-400 mb-6">Get the latest job opportunities delivered to your inbox</p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-xl bg-secondary-900 border border-secondary-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-white placeholder-secondary-500"
                />
                <Button variant="primary">
                  Subscribe
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-primary-500 flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-display font-bold">
                AZE<span className="text-primary-500">Jobs</span>
              </span>
            </Link>
            <p className="text-secondary-400 mb-6 max-w-sm">
              {t('heroSubtitle')}
            </p>
            <div className="space-y-3">
              <a href="mailto:contact@azejobs.com" className="flex items-center gap-3 text-secondary-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
                contact@azejobs.com
              </a>
              <a href="tel:+99450123456" className="flex items-center gap-3 text-secondary-400 hover:text-white transition-colors">
                <Phone className="w-5 h-5" />
                +994 50 123 45 67
              </a>
              <div className="flex items-start gap-3 text-secondary-400">
                <MapPin className="w-5 h-5 flex-shrink-0" />
                <span>Baku, Azerbaijan</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-secondary-400 hover:text-white hover:underline transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Job Seekers */}
          <div>
            <h4 className="font-semibold text-white mb-4">Job Seekers</h4>
            <ul className="space-y-3">
              {jobLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-secondary-400 hover:text-white hover:underline transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Employers */}
          <div>
            <h4 className="font-semibold text-white mb-4">Employers</h4>
            <ul className="space-y-3">
              {employerLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-secondary-400 hover:text-white hover:underline transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-secondary-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-secondary-500 text-sm">
              © {currentYear} AZEJobs. {t('allRightsReserved')}.
            </p>
            <div className="flex items-center gap-6 text-sm text-secondary-400">
              <Link to="/privacy" className="hover:text-white transition-colors">
                {t('privacyPolicy')}
              </Link>
              <Link to="/terms" className="hover:text-white transition-colors">
                {t('termsOfService')}
              </Link>
            </div>
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 rounded-lg text-secondary-400 hover:text-white hover:bg-secondary-800 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg text-secondary-400 hover:text-white hover:bg-secondary-800 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg text-secondary-400 hover:text-white hover:bg-secondary-800 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg text-secondary-400 hover:text-white hover:bg-secondary-800 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
