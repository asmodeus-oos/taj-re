export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { amount } = await req.json();
  if (!amount) {
    return res.status(400).json({ message: 'Amount is required' });
  }

  const apiKey = process.env.PAYMOB_API_KEY;
  const integrationId = process.env.PAYMOB_INTEGRATION_ID;

  // 1. Authenticate (sandbox)
  const authResp = await fetch('https://accept.paymobsolutions.com/api/auth/tokens', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ api_key: apiKey })
  });
  const authData = await authResp.json();
  const token = authData.token;

  // 2. Create order
  const orderResp = await fetch('https://accept.paymobsolutions.com/api/ecommerce/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      amount_cents: amount * 100, // Paymob expects cents
      currency: 'EGP',
      integration_id: Number(integrationId),
      items: []
    })
  });
  const orderData = await orderResp.json();
  const orderId = orderData.id;

  // 3. Request payment key (iframe)
  const hmac = process.env.PAYMOB_HMAC;
  const paymentKeyResp = await fetch('https://accept.paymobsolutions.com/api/acceptance/payment_keys', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      amount_cents: amount * 100,
      expiration: 3600,
      order_id: orderId,
      billing_data: {
        apartment: 'NA',
        email: 'test@example.com',
        floor: 'NA',
        first_name: 'Test',
        street: 'NA',
        building: 'NA',
        phone_number: '+201000000000',
        shipping_method: 'NA',
        postal_code: 'NA',
        city: 'Cairo',
        country: 'EG',
        last_name: 'User',
        state: 'NA'
      },
      currency: 'EGP',
      integration_id: Number(integrationId),
      lock_order_when_paid: true,
      token: token,
      hmac
    })
  });
  const paymentKeyData = await paymentKeyResp.json();
  const iframeUrl = paymentKeyData.payment_token
    ? `https://accept.paymobsolutions.com/api/acceptance/iframes/${paymentKeyData.payment_token}?payment_key=${paymentKeyData.payment_key}`
    : null;

  if (!iframeUrl) {
    return res.status(500).json({ message: 'Failed to obtain payment URL' });
  }

  return res.status(200).json({ iframe_url: iframeUrl });
}
