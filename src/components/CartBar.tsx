import { ShoppingCartIcon } from '@heroicons/react/24/outline';

import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ShoppingCartIcon } from '@heroicons/react/24/outline';
import { useCart } from '@/hooks/useCart';

const CartBar: React.FC = () => {
  const { t } = useTranslation();
  const { items, totalPrice } = useCart();
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="glass fixed bottom-0 inset-x-0 z-20 flex items-center justify-between p-4 md:p-6"
      aria-label={t('cartBar')}
    >
      <Link to="/cart" className="flex items-center space-x-2"
        aria-label={t('viewCart')}
      >
        <ShoppingCartIcon className="h-6 w-6 text-primary" />
        <span className="text-primary font-medium">{itemCount} {t('items')}</span>
        <span className="text-primary font-bold">{totalPrice.toFixed(2)} EGP</span>
      </Link>
    </div>
  );
};

export default CartBar;
