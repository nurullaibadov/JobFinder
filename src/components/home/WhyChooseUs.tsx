import { Zap, Shield, Target, Users, Clock, CheckCircle, TrendingUp, Award } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Badge } from '../ui';

const features = [
  {
    icon: <Target className="w-7 h-7" />,
    title: 'Smart Job Matching',
    description: 'Our AI-powered algorithm matches you with jobs that fit your skills and preferences perfectly.',
    color: 'primary',
  },
  {
    icon: <Shield className="w-7 h-7" />,
    title: 'Verified Companies',
    description: 'All companies on our platform are verified to ensure safe and legitimate job opportunities.',
    color: 'success',
  },
  {
    icon: <Zap className="w-7 h-7" />,
    title: 'Instant Applications',
    description: 'Apply to jobs with one click and get real-time updates on your application status.',
    color: 'warning',
  },
  {
    icon: <Users className="w-7 h-7" />,
    title: 'Expert Support',
    description: 'Our career experts are available 24/7 to help you with resume tips and interview prep.',
    color: 'accent',
  },
];

const stats = [
  { value: '98%', label: 'Success Rate' },
  { value: '24/7', label: 'Support Available' },
  { value: '50K+', label: 'Jobs Posted' },
  { value: '10K+', label: 'Happy Candidates' },
];

export function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="bg-white/10 text-white border-white/20 mb-4">
            {t('whyChooseUs')}
          </Badge>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            {t('whyChooseUs')}
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            We connect talented professionals with their dream opportunities through our innovative platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-white/20 text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-white/20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-4xl font-bold text-white mb-2">{stat.value}</p>
              <p className="text-white/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
