# Vercel Serverless Functions for Paymob Integration

## /api/paymob/initiate (POST)
- Request body: `{ "amount": number }`
- Flow:
  1. Authenticate with Paymob sandbox (`/api/authentication/`) using `PAYMOB_API_KEY`.
  2. Create an order (`/api/ecommerce/orders/`) with the amount (EGP) and currency.
  3. Generate an iframe payment token (`/api/acceptance/payment_keys/`) linking the order.
  4. Return `{ "iframe_url": "https://accept.paymobsolutions.com/api/acceptance/iframes/…" }`.

## /api/paymob/verify (GET)
- Query param: `payment_id`
- Flow:
  1. Call Paymob payment‑details endpoint with the `payment_id` and the stored `PAYMOB_HMAC`.
  2. Return `{ "success": true }` if `is_refunded` is false and `response_code` is 200.
  3. Otherwise return `{ "success": false }`.

These functions run in a serverless environment (Vercel/Netlify) and keep the secret keys out of the client bundle.
