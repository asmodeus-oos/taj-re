import { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface InitiateResult {
  iframeUrl?: string;
  error?: string;
}

export const initiatePayment = async (amount: number): Promise<InitiateResult> => {
  try {
    const res = await fetch('/api/paymob/initiate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ amount })
    });
    const data = await res.json();
    if (res.ok && data.iframe_url) {
      return { iframeUrl: data.iframe_url };
    }
    return { error: data.message || 'Payment initiation failed' };
  } catch (e) {
    return { error: (e as Error).message };
  }
};
