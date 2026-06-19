import { Translation, Language } from '../types';

export const translations: Translation = {
  // Navigation
  home: {
    en: 'Home',
    az: 'Ana Səhifə',
    ru: 'Главная',
  },
  jobs: {
    en: 'Jobs',
    az: 'İş Elanları',
    ru: 'Вакансии',
  },
  companies: {
    en: 'Companies',
    az: 'Şirkətlər',
    ru: 'Компании',
  },
  about: {
    en: 'About',
    az: 'Haqqımızda',
    ru: 'О нас',
  },
  contact: {
    en: 'Contact',
    az: 'Əlaqə',
    ru: 'Контакты',
  },

  // Auth
  login: {
    en: 'Login',
    az: 'Daxil Ol',
    ru: 'Войти',
  },
  register: {
    en: 'Register',
    az: 'Qeydiyyat',
    ru: 'Регистрация',
  },
  logout: {
    en: 'Logout',
    az: 'Çıxış',
    ru: 'Выйти',
  },
  email: {
    en: 'Email',
    az: 'Email',
    ru: 'Email',
  },
  password: {
    en: 'Password',
    az: 'Şifrə',
    ru: 'Пароль',
  },
  fullName: {
    en: 'Full Name',
    az: 'Tam Ad',
    ru: 'Полное имя',
  },

  // Job related
  searchJobs: {
    en: 'Search Jobs',
    az: 'İş Axtar',
    ru: 'Поиск работы',
  },
  searchPlaceholder: {
    en: 'Job title, keywords, or company name',
    az: 'İş adı, açar sözlər və ya şirkət adı',
    ru: 'Название должности, ключевые слова или компания',
  },
  location: {
    en: 'Location',
    az: 'Yer',
    ru: 'Местоположение',
  },
  locationPlaceholder: {
    en: 'City or country',
    az: 'Şəhər və ya ölkə',
    ru: 'Город или страна',
  },
  category: {
    en: 'Category',
    az: 'Kateqoriya',
    ru: 'Категория',
  },
  allCategories: {
    en: 'All Categories',
    az: 'Bütün Kateqoriyalar',
    ru: 'Все категории',
  },
  jobType: {
    en: 'Job Type',
    az: 'İş Növü',
    ru: 'Тип работы',
  },
  remoteType: {
    en: 'Remote Type',
    az: 'Uzaqdan İş Növü',
    ru: 'Тип удаленной работы',
  },
  experience: {
    en: 'Experience Level',
    az: 'Təcrübə Səviyyəsi',
    ru: 'Уровень опыта',
  },
  salary: {
    en: 'Salary',
    az: 'Maaş',
    ru: 'Зарплата',
  },
  postedDate: {
    en: 'Posted Date',
    az: 'Dərc Tarixi',
    ru: 'Дата публикации',
  },
  apply: {
    en: 'Apply Now',
    az: 'Müraciət Et',
    ru: 'Откликнуться',
  },
  saveJob: {
    en: 'Save Job',
    az: 'Yadda Saxla',
    ru: 'Сохранить',
  },
  requirements: {
    en: 'Requirements',
    az: 'Tələblər',
    ru: 'Требования',
  },
  benefits: {
    en: 'Benefits',
    az: 'Faydalar',
    ru: 'Преимущества',
  },
  skills: {
    en: 'Skills',
    az: 'Bacarıqlar',
    ru: 'Навыки',
  },
  description: {
    en: 'Description',
    az: 'Təsvir',
    ru: 'Описание',
  },
  vacancies: {
    en: 'Vacancies',
    az: 'Vakansiya',
    ru: 'Вакансии',
  },
  deadline: {
    en: 'Application Deadline',
    az: 'Müraciət Son Tarix',
    ru: 'Срок подачи',
  },

  // Job Types
  fullTime: {
    en: 'Full-time',
    az: 'Tam Ştat',
    ru: 'Полная занятость',
  },
  partTime: {
    en: 'Part-time',
    az: 'Yarım Ştat',
    ru: 'Частичная занятость',
  },
  contract: {
    en: 'Contract',
    az: 'Müqavilə',
    ru: 'Контракт',
  },
  freelance: {
    en: 'Freelance',
    az: 'Sərbəst',
    ru: 'Фриланс',
  },
  internship: {
    en: 'Internship',
    az: 'Təcrübə',
    ru: 'Стажировка',
  },

  // Remote Types
  onsite: {
    en: 'On-site',
    az: 'Ofisdə',
    ru: 'В офисе',
  },
  remote: {
    en: 'Remote',
    az: 'Uzaqdan',
    ru: 'Удаленно',
  },
  hybrid: {
    en: 'Hybrid',
    az: 'Qarışıq',
    ru: 'Гибрид',
  },

  // Experience Levels
  entry: {
    en: 'Entry Level',
    az: 'Başlanğıc',
    ru: 'Начальный',
  },
  mid: {
    en: 'Mid Level',
    az: 'Orta',
    ru: 'Средний',
  },
  senior: {
    en: 'Senior Level',
    az: 'Yüksək',
    ru: 'Старший',
  },
  lead: {
    en: 'Lead',
    az: 'Lider',
    ru: 'Лид',
  },
  executive: {
    en: 'Executive',
    az: 'İcraçı',
    ru: 'Руководитель',
  },

  // Dashboard
  dashboard: {
    en: 'Dashboard',
    az: 'Panel',
    ru: 'Панель',
  },
  myApplications: {
    en: 'My Applications',
    az: 'Müraciətlərim',
    ru: 'Мои отклики',
  },
  savedJobs: {
    en: 'Saved Jobs',
    az: 'Saxlanılan İşlər',
    ru: 'Сохраненные',
  },
  myJobs: {
    en: 'My Jobs',
    az: 'İşlərim',
    ru: 'Мои вакансии',
  },
  postJob: {
    en: 'Post a Job',
    az: 'İş Elanı Yerləşdir',
    ru: 'Разместить вакансию',
  },
  applicants: {
    en: 'Applicants',
    az: 'Müraciət Edənlər',
    ru: 'Соискатели',
  },

  // Company
  companyProfile: {
    en: 'Company Profile',
    az: 'Şirkət Profili',
    ru: 'Профиль компании',
  },
  companySize: {
    en: 'Company Size',
    az: 'Şirkət Ölçüsü',
    ru: 'Размер компании',
  },
  founded: {
    en: 'Founded',
    az: 'Quruldu',
    ru: 'Основан',
  },
  industry: {
    en: 'Industry',
    az: 'Sənaye',
    ru: 'Отрасль',
  },
  website: {
    en: 'Website',
    az: 'Veb Sayt',
    ru: 'Сайт',
  },

  // Admin
  adminPanel: {
    en: 'Admin Panel',
    az: 'Admin Paneli',
    ru: 'Админ панель',
  },
  users: {
    en: 'Users',
    az: 'İstifadəçilər',
    ru: 'Пользователи',
  },
  manageJobs: {
    en: 'Manage Jobs',
    az: 'İşləri İdarə Et',
    ru: 'Управление вакансиями',
  },
  manageCompanies: {
    en: 'Manage Companies',
    az: 'Şirkətləri İdarə Et',
    ru: 'Управление компаниями',
  },
  reports: {
    en: 'Reports',
    az: 'Hesabatlar',
    ru: 'Отчеты',
  },
  settings: {
    en: 'Settings',
    az: 'Parametrlər',
    ru: 'Настройки',
  },

  // Hero Section
  heroTitle: {
    en: 'Find Your Dream Job Today',
    az: 'Xəyalınızdakı İşi Tapın',
    ru: 'Найдите работу мечты сегодня',
  },
  heroSubtitle: {
    en: 'Connect with top employers and discover thousands of opportunities. Your next career move starts here.',
    az: 'Ən yaxşı işəgötürənlərlə əlaqə qurun və minlərlə imkan kəşf edin.',
    ru: 'Свяжитесь с лучшими работодателями и откройте тысячи возможностей.',
  },
  findJobs: {
    en: 'Find Jobs',
    az: 'İş Tap',
    ru: 'Найти работу',
  },
  postAJob: {
    en: 'Post a Job',
    az: 'İş Elanı Ver',
    ru: 'Разместить вакансию',
  },

  // Stats
  activeJobs: {
    en: 'Active Jobs',
    az: 'Aktiv İşlər',
    ru: 'Активных вакансий',
  },
  companies: {
    en: 'Companies',
    az: 'Şirkətlər',
    ru: 'Компаний',
  },
  jobSeekers: {
    en: 'Job Seekers',
    az: 'İş Axtaranlar',
    ru: 'Соискателей',
  },
  successfulHires: {
    en: 'Successful Hires',
    az: 'Uğurlu İşə Qəbul',
    ru: 'Успешных наймов',
  },

  // Footer
  allRightsReserved: {
    en: 'All rights reserved',
    az: 'Bütün hüquqlar qorunur',
    ru: 'Все права защищены',
  },
  privacyPolicy: {
    en: 'Privacy Policy',
    az: 'Məxfilik Siyasəti',
    ru: 'Политика конфиденциальности',
  },
  termsOfService: {
    en: 'Terms of Service',
    az: 'İstifadə Şərtləri',
    ru: 'Условия использования',
  },
  followUs: {
    en: 'Follow Us',
    az: 'Bizi İzləyin',
    ru: 'Подписывайтесь',
  },

  // Misc
  loading: {
    en: 'Loading...',
    az: 'Yüklənir...',
    ru: 'Загрузка...',
  },
  noResults: {
    en: 'No results found',
    az: 'Nəticə tapılmadı',
    ru: 'Результатов не найдено',
  },
  viewAll: {
    en: 'View All',
    az: 'Hamısına Bax',
    ru: 'Смотреть все',
  },
  featured: {
    en: 'Featured',
    az: 'Seçilmiş',
    ru: 'Рекомендуемые',
  },
  urgent: {
    en: 'Urgent',
    az: 'Təxirəsalınmaz',
    ru: 'Срочно',
  },
  perYear: {
    en: '/year',
    az: '/il',
    ru: '/год',
  },
  perMonth: {
    en: '/month',
    az: '/ay',
    ru: '/месяц',
  },
  perHour: {
    en: '/hour',
    az: '/saat',
    ru: '/час',
  },
  applications: {
    en: 'applications',
    az: 'müraciət',
    ru: 'откликов',
  },
  daysAgo: {
    en: 'days ago',
    az: 'gün əvvəl',
    ru: 'дней назад',
  },
  verify: {
    en: 'Verified',
    az: 'Təsdiqlənib',
    ru: 'Подтверждено',
  },
  featuredCompanies: {
    en: 'Featured Companies',
    az: 'Seçilmiş Şirkətlər',
    ru: 'Рекомендуемые компании',
  },
  browseByCategory: {
    en: 'Browse by Category',
    az: 'Kateqoriyaya Görə Gözdən Keçir',
    ru: 'Просмотр по категориям',
  },
  latestJobs: {
    en: 'Latest Jobs',
    az: 'Son İş Elanları',
    ru: 'Последние вакансии',
  },
  whyChooseUs: {
    en: 'Why Choose Us',
    az: 'Niyə Bizi Seçməlisiniz',
    ru: 'Почему выбирают нас',
  },
  getStarted: {
    en: 'Get Started',
    az: 'Başla',
    ru: 'Начать',
  },
  learnMore: {
    en: 'Learn More',
    az: 'Daha Çox Öyrən',
    ru: 'Узнать больше',
  },
  submit: {
    en: 'Submit',
    az: 'Göndər',
    ru: 'Отправить',
  },
  cancel: {
    en: 'Cancel',
    az: 'Ləğv Et',
    ru: 'Отмена',
  },
  save: {
    en: 'Save',
    az: 'Saxla',
    ru: 'Сохранить',
  },
  edit: {
    en: 'Edit',
    az: 'Redaktə Et',
    ru: 'Редактировать',
  },
  delete: {
    en: 'Delete',
    az: 'Sil',
    ru: 'Удалить',
  },
};

export function t(key: string, lang: Language): string {
  if (translations[key]) {
    return translations[key][lang];
  }
  return key;
}
