import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate, useParams } from 'react-router-dom';
import Header from '@/components/Header';
import CartBar from '@/components/CartBar';
import { useTranslation } from 'react-i18next';
import CheckoutModal from '@/components/CheckoutModal';
import { useCart } from '@/hooks/useCart';

const CheckoutResult: React.FC = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const paymentId = searchParams.get('payment_id');
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const [status, setStatus] = useState<'pending' | 'success' | 'failed'>('pending');

  useEffect(() => {
    if (!paymentId) {
      setStatus('failed');
      return;
    }
    // Verify payment via serverless endpoint
    fetch(`/api/paymob/verify?payment_id=${paymentId}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setStatus('success');
          clearCart();
        } else {
          setStatus('failed');
        }
      })
      .catch(() => setStatus('failed'));
  }, [paymentId, clearCart]);

  const goHome = () => navigate('/');

  return (
    <>
      <Header />
      <main className="pt-20 pb-24 max-w-6xl mx-auto px-4 text-center">
        {status === 'pending' && (
          <p className="text-primary">{t('verifyingPayment')}</p>
        )}
        {status === 'success' && (
          <>
            <p className="text-primary font-bold mb-4">{t('paymentSuccess')}</p>
            <button onClick={goHome} className="bg-primary text-white py-2 px-4 rounded-md">
              {t('continueShopping')}
            </button>
          </>
        )}
        {status === 'failed' && (
          <>
            <p className="text-primary font-bold mb-4">{t('paymentFailed')}</p>
            <button onClick={goHome} className="bg-primary text-white py-2 px-4 rounded-md">
              {t('tryAgain')}
            </button>
          </>
        )}
      </main>
      <CartBar />
    </>
  );
};

export default CheckoutResult;
