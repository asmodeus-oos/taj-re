# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + TypeScript + Vite + Tailwind CSS + shadcn/ui + Framer Motion

## Users

- **Primary users:** Customers of the restaurant chain who browse the menu and place orders (delivery, pickup, or dine‑in) through a web storefront.
- **Locale:** Arabic is the default language; English is also fully supported via a language toggle.

## Product Purpose

Provide a bilingual, multi‑branch food‑ordering storefront that lets customers view menus, select items, customize options, and complete checkout. The app must work offline as a PWA and be ready to swap the mocked data layer for a Supabase backend without changing the UI components.

## Positioning

A premium, Apple‑style liquid‑glass visual experience combined with full RTL support and a seamless bilingual workflow, differentiating the product from generic restaurant ordering sites.

## Operating Context

- Runs in the browser on desktop, tablet, and mobile devices.
- Persists theme and language preferences in `localStorage`.
- Honors `prefers-color-scheme` on first load and `prefers-reduced-motion` for all animations.
- Uses a service worker for offline capabilities and implements a PWA manifest.
- URL structure uses branch slugs (e.g., `/new-damietta`) and dynamic routing for categories and items.

## Capabilities and Constraints

- Multi‑branch routing (`/:branchSlug`).
- Bilingual content via `/src/i18n/ar.json` and `en.json` accessed through a `t()` hook.
- Theme toggle (light/dark/system) with a blocking inline script in `index.html` to avoid flash of unstyled content.
- Language toggle that sets `<html lang>` and `<html dir>` and persists the choice.
- Responsive layout: mobile‑first, 1‑column on phones, 2‑column on tablets, up to 3‑column on desktops, with a sticky glass header and cart bar.
- Glass UI utilities applied to header, cart bar, category chips, item bottom sheet, modals, and toasts.
- No more than four visible glass layers; fallback `@supports` raises surface opacity when `backdrop-filter` is unsupported.
- Accessibility: focus rings, 44 px minimum touch targets, logical CSS properties for RTL, tabular‑nums, and clamped fluid typography.
- Performance: 200 ms tap easing, 320 ms spring for sheets, staggered card grid animations, all disabled under `prefers-reduced-motion`.
- Image handling: lazy‑loaded 4:3 card images with blurred placeholders.
- Data layer: typed `/src/data` with realistic seed content and placeholders for future Supabase integration.

## Brand Commitments

- **Brand name:** Taj Mahal (restaurant chain).
- **Default branch:** New Damietta.
- No explicit visual assets (logo, imagery) have been supplied yet.

## Evidence on Hand

- Detailed product brief (provided by the user) describing tech stack, visual direction, data model, UI flows, and accessibility requirements.
- No external assets (logo files, images) have been uploaded.

## Product Principles

1. **Bilingual First:** Full RTL support and language toggle with accurate locale‑aware formatting.
2. **Liquid‑Glass UI:** Consistent glass components for key interactive surfaces.
3. **Offline‑First PWA:** Service worker, manifest, and cached data ensure functionality without network.
4. **Accessibility‑Centric:** Focus rings, hit‑target sizing, and reduced‑motion compliance.
5. **Scalable Architecture:** Mock data layer ready to be replaced by Supabase without UI changes.

## Accessibility & Inclusion

- Focus-visible outlines on all interactive elements.
- Minimum 44 px touch targets.
- Logical CSS properties (`ps`, `pe`, etc.) for RTL mirroring.
- Tabular numbers and locale‑aware number formatting.
- `prefers-reduced-motion` respected for all animations.
