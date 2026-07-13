# Glamify — Beauty & Cosmetics Shop

A Next.js 14 (App Router) + Tailwind CSS storefront for a beauty & cosmetics
brand, styled in a black / white / red palette, structured after
[beyondbeauty.co.ke](https://beyondbeauty.co.ke) (top announcement bar,
category navigation, sortable product grid, sliding cart bag, WhatsApp
"chat to order", M-Pesa checkout).

## Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS 3.4** — custom `ink` / `paper` / `glam` (red) palette
- **next/font** — Fraunces (display serif) + Manrope (body sans)
- React Context for cart state (no external state library)
- All product data is local mock data in `src/data/products.ts` — swap in a
  real backend/CMS by replacing that file with API calls

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To build for production:

```bash
npm run build
npm start
```

## Project structure

```
src/
  app/
    layout.tsx            Root layout — fonts, header, footer, cart drawer
    page.tsx               Homepage (hero, categories, bestsellers, promo)
    category/[slug]/       Category listing pages (skincare, makeup, ...)
    products/[slug]/       Product detail page
    checkout/               Checkout with mock M-Pesa payment flow
    policies/[slug]/       Delivery/Privacy/Terms pages
    contact/, how-to-order/, account/
  components/              Header, Footer, Hero, ProductCard, CartDrawer, ...
  context/CartContext.tsx  Cart state (add/remove/update quantity)
  data/products.ts         Mock product catalog
  data/categories.ts       Category nav data
  types/                   Shared TypeScript types
```

## Design notes

- **Palette:** near-black `ink` (#0b0b0c), warm off-white `paper` (#fbfaf8)
  and a single crimson-red accent `glam-500` (#c8102e) used sparingly for
  price, sale tags, CTAs and the signature "lipstick swipe" underline.
- **Signature element:** a red underline/swipe (`.swipe-underline` in
  `globals.css`) draws in on hover — a nod to a lipstick stroke, used on the
  hero headline and nav links instead of a generic drop shadow or gradient.
- **Typography:** Fraunces (serif, editorial) for headings paired with
  Manrope (sans, clean) for body/UI text — a beauty-editorial feel rather
  than a generic sans-only tech look.
- Placeholder product imagery uses [placehold.co](https://placehold.co) in
  brand colors — swap `image` / `gallery` URLs in `src/data/products.ts` for
  real product photography.

## Notes on this environment

This project was generated without npm registry access, so dependencies
have **not** been installed or build-verified here. Run `npm install`
locally to pull in Next.js, React and Tailwind, then `npm run dev` — the
code follows standard, stable APIs for Next 14 / Tailwind 3.4 and should run
as-is. If you hit a version mismatch, pin the versions in `package.json` to
your installed Node/npm.
