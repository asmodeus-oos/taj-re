import React from 'react';
import { useTranslation } from 'react-i18next';
import { GlobeAltIcon } from '@heroicons/react/24/solid';

const LanguageToggle: React.FC = () => {
  const { i18n } = useTranslation();
  const toggleLanguage = () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
    document.documentElement.setAttribute('lang', newLang);
    document.documentElement.setAttribute('dir', newLang === 'ar' ? 'rtl' : 'ltr');
    localStorage.setItem('lang', newLang);
  };

  return (
    <button
      aria-label="Toggle language"
      onClick={toggleLanguage}
      className="flex items-center p-2 rounded-full focus-visible:ring-2 focus-visible:ring-primary"
    >
      <GlobeAltIcon className="h-5 w-5 mr-1" />
      {i18n.language === 'ar' ? 'English' : 'العربية'}
    </button>
  );
};

export default LanguageToggle;
