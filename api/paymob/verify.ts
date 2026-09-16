export default async function handler(req, res) {
  const { payment_id } = req.query;
  if (!payment_id) {
    return res.status(400).json({ success: false, message: 'payment_id required' });
  }

  const apiKey = process.env.PAYMOB_API_KEY;

  // Authenticate (sandbox)
  const authResp = await fetch('https://accept.paymobsolutions.com/api/auth/tokens', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ api_key: apiKey })
  });
  const authData = await authResp.json();
  const token = authData.token;

  // Verify transaction
  const verifyResp = await fetch(`https://accept.paymobsolutions.com/api/acceptance/transactions/${payment_id}`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` }
  });
  const verifyData = await verifyResp.json();

  const success = verifyData.success && verifyData.is_refunded === false && verifyData.response_code === 200;
  return res.status(200).json({ success });
}
