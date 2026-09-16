import React from 'react';
import Header from '@/components/Header';
import CartBar from '@/components/CartBar';
import { useCart } from '@/hooks/useCart';
import { useTranslation } from 'react-i18next';

const CartPage: React.FC = () => {
  const { items, totalPrice, clearCart } = useCart();
  const { t } = useTranslation();

  return (
    <>
      <Header />
      <main className="pt-20 pb-24 max-w-6xl mx-auto px-4">
        <h2 className="text-primary font-bold mb-4">{t('yourCart')}</h2>
        {items.length === 0 ? (
          <p className="text-muted">{t('cartEmpty')}</p>
        ) : (
          <div className="space-y-4">
            {items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center glass p-3">
                <span className="text-primary">{item.name}</span>
                <span className="text-primary">{item.quantity} × {item.price.toFixed(2)} EGP</span>
              </div>
            ))}
            <div className="flex justify-between items-center glass p-3 mt-4">
              <strong className="text-primary">{t('total')}</strong>
              <span className="text-primary">{totalPrice.toFixed(2)} EGP</span>
            </div>
            <button
              onClick={clearCart}
              className="mt-4 w-full bg-primary text-white py-2 rounded-md hover:bg-primary/90"
            >{t('clearCart')}</button>
            {/* Checkout button will open CheckoutModal (not shown here) */}
          </div>
        )}
      </main>
      <CartBar />
    </>
  );
};

export default CartPage;
