import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRightIcon } from '@heroicons/react/24/outline';
import { useTranslation } from 'react-i18next';
import ThemeToggle from '@/components/ThemeToggle';
import LanguageToggle from '@/components/LanguageToggle';
import Logo from '@/assets/logo.svg'; // placeholder, you should add a logo file

const Header: React.FC = () => {
  const { branchSlug } = useParams();
  const { t } = useTranslation();
  const isOpen = true; // placeholder, replace with real branch status logic

  return (
    <header className="glass fixed top-0 inset-x-0 z-10 flex items-center justify-between p-4 md:p-6"
      aria-label={t('header')}
    >
      <Link to={`/${branchSlug || ''}`} className="flex items-center space-x-2"
        aria-label={t('home')}
      >
        <img src={Logo} alt="Logo" className="h-8 w-8" />
        <h1 className="text-primary font-bold" >{branchSlug ? branchSlug.replace('-', ' ') : 'Taj Mahal'}</h1>
      </Link>
      <div className="flex items-center space-x-2">
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${isOpen ? 'bg-primary text-white' : 'bg-muted text-primary'}`}
        >{isOpen ? t('status.open') : t('status.closed')}</span>
        <LanguageToggle />
        <ThemeToggle />
        <Link to="/cart" className="relative"
          aria-label={t('cart')}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.35 2.7a1 1 0 00-.15.45V17a1 1 0 001 1h12a1 1 0 001-1v-1.85a1 1 0 00-.15-.45L17 13" />
          </svg>
          <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-primary rounded-full">0</span>
        </Link>
      </div>
    </header>
  );
};

export default Header;
