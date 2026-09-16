import React, { useState } from 'react';
import Header from '@/components/Header';
import CartBar from '@/components/CartBar';
import { useTranslation } from 'react-i18next';
import { useCart } from '@/hooks/useCart';
import CheckoutModal from '@/components/CheckoutModal';

const SearchPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { items, totalPrice } = useCart();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const handleSearch = () => {
    // Simple client-side filter over mock data (replace with real API later)
    const lower = query.toLowerCase();
    const all = [] as any[]; // you should import all items from data
    const filtered = all.filter(item =>
      (i18n.language === 'ar' ? item.name_ar : item.name_en).toLowerCase().includes(lower) ||
      (i18n.language === 'ar' ? item.description_ar : item.description_en).toLowerCase().includes(lower)
    );
    setResults(filtered);
  };

  return (
    <>
      <Header />
      <main className="pt-20 pb-24 max-w-6xl mx-auto px-4">
        <h2 className="text-primary font-bold mb-4">{t('search')}</h2>
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={t('searchPlaceholder')}
          className="w-full p-2 border border-surfaceBorder rounded-md mb-4"
        />
        <button onClick={handleSearch} className="mb-4 bg-primary text-white py-2 px-4 rounded-md">{t('search')}</button>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.map(item => (
            <div key={item.id} className="glass p-4">
              <h3 className="text-primary font-medium">{i18n.language === 'ar' ? item.name_ar : item.name_en}</h3>
              <p className="text-muted text-sm">
                {i18n.language === 'ar' ? item.description_ar : item.description_en}
              </p>
            </div>
          ))}
        </div>
      </main>
      <CartBar />
      {isCheckoutOpen && (
        <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} total={totalPrice} />
      )}
    </>
  );
};

export default SearchPage;
