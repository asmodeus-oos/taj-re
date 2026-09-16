# Taj Mahal Storefront

## Overview
A bilingual (Arabic / English) restaurant ordering web app built with React + TypeScript, Vite, Tailwind CSS, shadcn/ui, and Framer Motion. It features an Apple‑style liquid‑glass UI, full RTL support, a responsive layout, offline‑first PWA capabilities, and integration with Paymob for Egyptian payments.

## Features
- **Liquid‑glass UI** (`.glass` utility) applied to header, cart bar, chips, modals, and toasts.
- **Responsive design**: mobile‑first, 1‑col → 2‑col → 3‑col, max‑w‑6xl on desktop.
- **Bilingual**: Arabic default, English toggle, full RTL mirroring using logical CSS properties.
- **Theme toggle** (light/dark/system) with blocking inline script to avoid flash‑of‑unstyled content.
- **Accessibility**: focus rings, 44 px minimum touch targets, prefers‑reduced‑motion compliance.
- **PWA**: offline menu browsing, service worker caching, installable manifest.
- **Payment**: Paymob sandbox integration (serverless functions for token generation and verification).
- **Mock data layer** in `/src/data` ready for replacement by Supabase without UI changes.
- **Testing**: Vitest unit tests, Cypress e2e, Lighthouse > 90.

## Getting Started
```bash
# Clone repository (if you forked this)
git clone <repo-url>
cd taj

# Install dependencies
npm install

# Run dev server
npm run dev
```
Open http://localhost:5173 in your browser.

## Deployment
The project is configured for Vercel (or Netlify). After connecting your repo, set the following environment variables in the dashboard:
- `PAYMOB_API_KEY`
- `PAYMOB_INTEGRATION_ID`
- `PAYMOB_HMAC`

Vercel will automatically run `npm run build` and serve the generated static site.

## Scripts
- `npm run dev` – Development server.
- `npm run build` – Production build.
- `npm run preview` – Preview production build locally.
- `npm run lint` – Lint the code.
- `npm run test` – Run Vitest unit tests.
- `npm run cypress` – Open Cypress UI for e2e tests.

## Directory Structure
```
src/
  assets/            # placeholder images, logo.svg
  components/       # UI components (Header, CartBar, etc.)
  contexts/          # ThemeContext
  data/              # Mock data (branches, categories, items)
  hooks/             # useCart, useCheckout, etc.
  i18n.ts           # i18next initialization
  lib/               # paymob wrapper, API shim
  pages/             # Route components
  styles/            # Tailwind globals & glass utility
  main.tsx, App.tsx
public/
  index.html        # Inline theme & language init script
api/
  paymob.ts          # Serverless endpoints for Paymob
.vercel.json        # Vercel config with env vars
```

## License
MIT – feel free to adapt, extend, and ship this storefront for any restaurant chain.
