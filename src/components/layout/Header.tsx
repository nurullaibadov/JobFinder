import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  Menu,
  X,
  Sun,
  Moon,
  Globe,
  ChevronDown,
  User,
  Building2,
  LayoutDashboard,
  LogOut,
  Settings,
  Bell,
} from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage, languages } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../ui';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const { user, profile, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const navLinks = [
    { to: '/', label: t('home') },
    { to: '/jobs', label: t('jobs') },
    { to: '/companies', label: t('companies') },
    { to: '/about', label: t('about') },
    { to: '/contact', label: t('contact') },
  ];

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const getRoleLabel = () => {
    if (!profile?.role) return '';
    switch (profile.role) {
      case 'admin':
        return t('adminPanel');
      case 'employer':
        return t('dashboard');
      default:
        return t('dashboard');
    }
  };

  const getDashboardPath = () => {
    if (!profile?.role) return '/dashboard';
    switch (profile.role) {
      case 'admin':
        return '/admin';
      case 'employer':
        return '/employer';
      default:
        return '/dashboard';
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 dark:bg-secondary-950/90 backdrop-blur-xl shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-primary-500 flex items-center justify-center shadow-lg shadow-primary-500/30 group-hover:shadow-xl group-hover:shadow-primary-500/40 transition-all duration-300">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-display font-bold text-secondary-900 dark:text-white">
              AZE<span className="text-primary-600">Jobs</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.to
                    ? 'text-primary-600 bg-primary-50 dark:bg-primary-900/20'
                    : 'text-secondary-600 dark:text-secondary-300 hover:text-secondary-900 dark:hover:text-white hover:bg-secondary-100 dark:hover:bg-secondary-800'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white hover:bg-secondary-100 dark:hover:bg-secondary-800 transition-all duration-200"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white hover:bg-secondary-100 dark:hover:bg-secondary-800 transition-all duration-200"
              >
                <Globe className="w-5 h-5" />
                <span className="text-sm font-medium uppercase">{language}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isLangOpen ? 'rotate-180' : ''}`} />
              </button>
              {isLangOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsLangOpen(false)} />
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-secondary-900 rounded-xl shadow-xl border border-secondary-200 dark:border-secondary-800 py-2 z-20 animate-slide-down">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          setIsLangOpen(false);
                        }}
                        className={`w-full px-4 py-2.5 text-left text-sm hover:bg-secondary-100 dark:hover:bg-secondary-800 transition-colors ${
                          language === lang.code
                            ? 'text-primary-600 bg-primary-50 dark:bg-primary-900/20'
                            : 'text-secondary-700 dark:text-secondary-300'
                        }`}
                      >
                        <span className="font-bold mr-2">{lang.flag}</span>
                        {lang.name}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Auth / Profile */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-3 pl-3 pr-4 py-2 rounded-xl hover:bg-secondary-100 dark:hover:bg-secondary-800 transition-all duration-200"
                >
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-600 to-primary-500 flex items-center justify-center">
                    {profile?.avatar_url ? (
                      <img
                        src={profile.avatar_url}
                        alt={profile.full_name || ''}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      <User className="w-5 h-5 text-white" />
                    )}
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium text-secondary-900 dark:text-white truncate max-w-[120px]">
                      {profile?.full_name || 'User'}
                    </p>
                    <p className="text-xs text-secondary-500 capitalize">
                      {profile?.role || 'Job Seeker'}
                    </p>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-secondary-400 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
                </button>
                {isProfileOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setIsProfileOpen(false)} />
                    <div className="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-secondary-900 rounded-xl shadow-xl border border-secondary-200 dark:border-secondary-800 py-2 z-20 animate-slide-down">
                      <Link
                        to={getDashboardPath()}
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-800 hover:text-secondary-900 dark:hover:text-white transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        {getRoleLabel()}
                      </Link>
                      {profile?.role === 'employer' && (
                        <Link
                          to="/employer/post-job"
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-800 hover:text-secondary-900 dark:hover:text-white transition-colors"
                        >
                          <Building2 className="w-4 h-4" />
                          {t('postAJob')}
                        </Link>
                      )}
                      <Link
                        to="/settings"
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-800 hover:text-secondary-900 dark:hover:text-white transition-colors"
                      >
                        <Settings className="w-4 h-4" />
                        {t('settings')}
                      </Link>
                      <hr className="my-2 border-secondary-200 dark:border-secondary-800" />
                      <button
                        onClick={handleSignOut}
                        className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-error-600 dark:text-error-400 hover:bg-error-50 dark:hover:bg-error-900/20 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        {t('logout')}
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    {t('login')}
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm">{t('register')}</Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white hover:bg-secondary-100 dark:hover:bg-secondary-800 transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white dark:bg-secondary-900 border-t border-secondary-200 dark:border-secondary-800 shadow-xl animate-slide-down">
            <div className="container-custom py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === link.to
                      ? 'text-primary-600 bg-primary-50 dark:bg-primary-900/20'
                      : 'text-secondary-600 dark:text-secondary-300 hover:text-secondary-900 dark:hover:text-white hover:bg-secondary-100 dark:hover:bg-secondary-800'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <hr className="my-3 border-secondary-200 dark:border-secondary-800" />
              {/* Mobile Theme & Language */}
              <div className="flex items-center gap-4 px-4">
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-2 text-secondary-600 dark:text-secondary-400"
                >
                  {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                  <span className="text-sm">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                </button>
              </div>
              <div className="flex items-center gap-2 px-4 py-2">
                <Globe className="w-5 h-5 text-secondary-400" />
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={`px-2 py-1 rounded text-sm font-medium ${
                      language === lang.code
                        ? 'bg-primary-600 text-white'
                        : 'text-secondary-600 dark:text-secondary-400'
                    }`}
                  >
                    {lang.flag}
                  </button>
                ))}
              </div>
              {user ? (
                <div className="px-4 pt-2">
                  <Link
                    to={getDashboardPath()}
                    className="block w-full btn-primary text-center"
                  >
                    {getRoleLabel()}
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="block w-full mt-2 text-center text-error-600 py-2"
                  >
                    {t('logout')}
                  </button>
                </div>
              ) : (
                <div className="px-4 pt-2 space-y-2">
                  <Link to="/login" className="block w-full btn-secondary text-center">
                    {t('login')}
                  </Link>
                  <Link to="/register" className="block w-full btn-primary text-center">
                    {t('register')}
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
