import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n';
import BranchHome from '@/pages/BranchHome';
import CategoryPage from '@/pages/CategoryPage';
import ItemDetailPage from '@/pages/ItemDetailPage';
import CartPage from '@/pages/CartPage';
import SearchPage from '@/pages/SearchPage';
import NotFound from '@/pages/NotFound';
import CheckoutResult from '@/pages/CheckoutResult';

const queryClient = new QueryClient();

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <I18nextProvider i18n={i18n}>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<BranchHome />} />
              <Route path="/:branchSlug" element={<BranchHome />} />
              <Route path="/:branchSlug/category/:categoryId" element={<CategoryPage />} />
              <Route path="/:branchSlug/item/:itemId" element={<ItemDetailPage />} />
              <Route path="/:branchSlug/cart" element={<CartPage />} />
              <Route path="/:branchSlug/search" element={<SearchPage />} />
              <Route path="/:branchSlug/checkout-result" element={<CheckoutResult />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </I18nextProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default App;
