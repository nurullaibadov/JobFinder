import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const languages: { code: Language; name: string; flag: string }[] = [
  { code: 'en', name: 'English', flag: 'EN' },
  { code: 'az', name: 'Azərbaycanca', flag: 'AZ' },
  { code: 'ru', name: 'Русский', flag: 'RU' },
];

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('language') as Language;
      if (stored && ['en', 'az', 'ru'].includes(stored)) return stored;
      const browserLang = navigator.language.split('-')[0];
      if (['en', 'az', 'ru'].includes(browserLang)) return browserLang as Language;
    }
    return 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    const translations: Record<string, Record<Language, string>> = {
      home: { en: 'Home', az: 'Ana Səhifə', ru: 'Главная' },
      jobs: { en: 'Jobs', az: 'İş Elanları', ru: 'Вакансии' },
      companies: { en: 'Companies', az: 'Şirkətlər', ru: 'Компании' },
      about: { en: 'About', az: 'Haqqımızda', ru: 'О нас' },
      contact: { en: 'Contact', az: 'Əlaqə', ru: 'Контакты' },
      login: { en: 'Login', az: 'Daxil Ol', ru: 'Войти' },
      register: { en: 'Register', az: 'Qeydiyyat', ru: 'Регистрация' },
      searchJobs: { en: 'Search Jobs', az: 'İş Axtar', ru: 'Поиск работы' },
      searchPlaceholder: { en: 'Job title, keywords, or company', az: 'İş adı, açar sözlər', ru: 'Название должности' },
      locationPlaceholder: { en: 'City or country', az: 'Şəhər və ya ölkə', ru: 'Город или страна' },
      heroTitle: { en: 'Find Your Dream Job Today', az: 'Xəyalınızdakı İşi Tapın', ru: 'Найдите работу мечты' },
      heroSubtitle: { en: 'Connect with top employers and discover thousands of opportunities', az: 'Ən yaxşı işəgötürənlərlə əlaqə qurun', ru: 'Свяжитесь с лучшими работодателями' },
      findJobs: { en: 'Find Jobs', az: 'İş Tap', ru: 'Найти работу' },
      postAJob: { en: 'Post a Job', az: 'İş Elanı Ver', ru: 'Разместить вакансию' },
      activeJobs: { en: 'Active Jobs', az: 'Aktiv İşlər', ru: 'Активных вакансий' },
      jobSeekers: { en: 'Job Seekers', az: 'İş Axtaranlar', ru: 'Соискателей' },
      successfulHires: { en: 'Successful Hires', az: 'Uğurlu İşə Qəbul', ru: 'Успешных наймов' },
      allCategories: { en: 'All Categories', az: 'Bütün Kateqoriyalar', ru: 'Все категории' },
      category: { en: 'Category', az: 'Kateqoriya', ru: 'Категория' },
      jobType: { en: 'Job Type', az: 'İş Növü', ru: 'Тип работы' },
      remoteType: { en: 'Remote Type', az: 'Uzaqdan İş Növü', ru: 'Тип удаленной работы' },
      experience: { en: 'Experience', az: 'Təcrübə', ru: 'Опыт' },
      salary: { en: 'Salary', az: 'Maaş', ru: 'Зарплата' },
      apply: { en: 'Apply Now', az: 'Müraciət Et', ru: 'Откликнуться' },
      saveJob: { en: 'Save Job', az: 'Saxla', ru: 'Сохранить' },
      requirements: { en: 'Requirements', az: 'Tələblər', ru: 'Требования' },
      benefits: { en: 'Benefits', az: 'Faydalar', ru: 'Преимущества' },
      skills: { en: 'Skills', az: 'Bacarıqlar', ru: 'Навыки' },
      description: { en: 'Description', az: 'Təsvir', ru: 'Описание' },
      deadline: { en: 'Deadline', az: 'Son Tarix', ru: 'Срок' },
      fullTime: { en: 'Full-time', az: 'Tam Ştat', ru: 'Полная занятость' },
      partTime: { en: 'Part-time', az: 'Yarım Ştat', ru: 'Частичная занятость' },
      contract: { en: 'Contract', az: 'Müqavilə', ru: 'Контракт' },
      freelance: { en: 'Freelance', az: 'Sərbəst', ru: 'Фриланс' },
      internship: { en: 'Internship', az: 'Təcrübə', ru: 'Стажировка' },
      onsite: { en: 'On-site', az: 'Ofisdə', ru: 'В офисе' },
      remote: { en: 'Remote', az: 'Uzaqdan', ru: 'Удаленно' },
      hybrid: { en: 'Hybrid', az: 'Qarışıq', ru: 'Гибрид' },
      entry: { en: 'Entry Level', az: 'Başlanğıc', ru: 'Начальный' },
      mid: { en: 'Mid Level', az: 'Orta', ru: 'Средний' },
      senior: { en: 'Senior Level', az: 'Yüksək', ru: 'Старший' },
      lead: { en: 'Lead', az: 'Lider', ru: 'Лид' },
      executive: { en: 'Executive', az: 'İcraçı', ru: 'Руководитель' },
      featured: { en: 'Featured', az: 'Seçilmiş', ru: 'Рекомендуемые' },
      urgent: { en: 'Urgent', az: 'Təxirəsalınmaz', ru: 'Срочно' },
      perYear: { en: '/year', az: '/il', ru: '/год' },
      perMonth: { en: '/month', az: '/ay', ru: '/месяц' },
      perHour: { en: '/hour', az: '/saat', ru: '/час' },
      applications: { en: 'applications', az: 'müraciət', ru: 'откликов' },
      daysAgo: { en: 'days ago', az: 'gün əvvəl', ru: 'дней назад' },
      dashboard: { en: 'Dashboard', az: 'Panel', ru: 'Панель' },
      myApplications: { en: 'My Applications', az: 'Müraciətlərim', ru: 'Мои отклики' },
      savedJobs: { en: 'Saved Jobs', az: 'Saxlanılan', ru: 'Сохраненные' },
      myJobs: { en: 'My Jobs', az: 'İşlərim', ru: 'Мои вакансии' },
      applicants: { en: 'Applicants', az: 'Müraciət Edənlər', ru: 'Соискатели' },
      adminPanel: { en: 'Admin Panel', az: 'Admin Paneli', ru: 'Админ панель' },
      users: { en: 'Users', az: 'İstifadəçilər', ru: 'Пользователи' },
      loading: { en: 'Loading...', az: 'Yüklənir...', ru: 'Загрузка...' },
      noResults: { en: 'No results found', az: 'Nəticə tapılmadı', ru: 'Результатов не найдено' },
      viewAll: { en: 'View All', az: 'Hamısına Bax', ru: 'Смотреть все' },
      featuredCompanies: { en: 'Featured Companies', az: 'Seçilmiş Şirkətlər', ru: 'Рекомендуемые компании' },
      browseByCategory: { en: 'Browse by Category', az: 'Kateqoriyalara Bax', ru: 'Просмотр по категориям' },
      latestJobs: { en: 'Latest Jobs', az: 'Son İşlər', ru: 'Последние вакансии' },
      whyChooseUs: { en: 'Why Choose Us', az: 'Niyə Bizi Seçin', ru: 'Почему выбирают нас' },
      allRightsReserved: { en: 'All rights reserved', az: 'Bütün hüquqlar qorunur', ru: 'Все права защищены' },
      privacyPolicy: { en: 'Privacy Policy', az: 'Məxfilik', ru: 'Конфиденциальность' },
      termsOfService: { en: 'Terms of Service', az: 'İstifadə Şərtləri', ru: 'Условия' },
      followUs: { en: 'Follow Us', az: 'Bizi İzləyin', ru: 'Подписывайтесь' },
      getStarted: { en: 'Get Started', az: 'Başla', ru: 'Начать' },
      learnMore: { en: 'Learn More', az: 'Daha Çox', ru: 'Узнать больше' },
      submit: { en: 'Submit', az: 'Göndər', ru: 'Отправить' },
      cancel: { en: 'Cancel', az: 'Ləğv Et', ru: 'Отмена' },
      save: { en: 'Save', az: 'Saxla', ru: 'Сохранить' },
      edit: { en: 'Edit', az: 'Redaktə Et', ru: 'Редактировать' },
      delete: { en: 'Delete', az: 'Sil', ru: 'Удалить' },
      verify: { en: 'Verified', az: 'Təsdiqlənib', ru: 'Подтверждено' },
      companyProfile: { en: 'Company Profile', az: 'Şirkət Profili', ru: 'Профиль компании' },
      companySize: { en: 'Company Size', az: 'Şirkət Ölçüsü', ru: 'Размер компании' },
      founded: { en: 'Founded', az: 'Quruldu', ru: 'Основан' },
      industry: { en: 'Industry', az: 'Sənaye', ru: 'Отрасль' },
      website: { en: 'Website', az: 'Veb Sayt', ru: 'Сайт' },
      location: { en: 'Location', az: 'Yer', ru: 'Местоположение' },
      email: { en: 'Email', az: 'Email', ru: 'Email' },
      password: { en: 'Password', az: 'Şifrə', ru: 'Пароль' },
      fullName: { en: 'Full Name', az: 'Tam Ad', ru: 'Полное имя' },
      logout: { en: 'Logout', az: 'Çıxış', ru: 'Выйти' },
      settings: { en: 'Settings', az: 'Parametrlər', ru: 'Настройки' },
    };

    if (translations[key]) {
      return translations[key][language];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

export { languages };
