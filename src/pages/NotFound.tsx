import React from 'react';
import { useTranslation } from 'react-i18next';

const NotFound: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div className="flex items-center justify-center h-screen bg-surface">
      <h1 className="text-2xl font-bold text-primary">{t('pageNotFound')}</h1>
    </div>
  );
};

export default NotFound;
