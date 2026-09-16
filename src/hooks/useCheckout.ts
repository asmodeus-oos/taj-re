import { useState } from 'react';
import { initiatePayment } from '@/lib/paymob';
import { useTranslation } from 'react-i18next';

export const useCheckout = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const initiate = async (total: number) => {
    setLoading(true);
    setError(null);
    const result = await initiatePayment(total);
    setLoading(false);
    if (result.error) {
      setError(result.error);
      return null;
    }
    return result;
  };

  return { initiatePayment: initiate, loading, error };
};
