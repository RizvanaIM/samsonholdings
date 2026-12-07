# samsonholdings
Official website for Samson Holdings Pvt Ltd. Developed using next.js

# Samson Holdings (Pvt) Ltd. & Glezol E-Store

Next.js (App Router + TypeScript + Tailwind CSS) digital presence website for **Samson Holdings (Pvt) Ltd.** (`/`), featuring a linked **Glezol** e-commerce storefront (`/glezol`) with instant WhatsApp ordering.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` for Samson Holdings and `http://localhost:3000/glezol` for Glezol.

## Placeholder Replacement Checklist

Search for `PLACEHOLDER` in the codebase to see every spot marked with clear comments:

1. **Company & Brand Logos (`src/data/siteConfig.ts`)**
   - Put your official Samson Holdings logo in `public/images/samson-logo.png` and update `SITE_CONFIG.logoPath`.
   - Put your brand/partner logos in `public/images/brands/` and update `BRAND_LOGOS` in `src/data/siteConfig.ts`.
   - Put the Glezol logo in `public/images/glezol-logo.png` and update `src/components/Navbar.tsx` and `src/components/Footer.tsx`.
2. **Sector Photos (`src/data/siteConfig.ts`)**
   - Put sector photos in `public/images/sectors/` and update `imagePlaceholder` inside `SECTORS`.
3. **Glezol Product Photos & Prices (`src/data/glezolProducts.ts`)**
   - Put square product images in `public/images/glezol/` and update `image` and `variants` (`size`, `priceLKR`, `sku`) inside `GLEZOL_PRODUCTS`.
4. **WhatsApp Order Number & Official Email (`src/data/siteConfig.ts`)**
   - Update `SITE_CONFIG.contact.whatsappNumber` (international digits only, no `+`, e.g. `94771234567`).
   - Update `SITE_CONFIG.contact.email`, `socials.linkedinUrl`, and `socials.facebookUrl`.
5. **Email Form Delivery (`src/app/api/contact/route.ts`)**
   - Install Resend (`npm install resend`), add `RESEND_API_KEY` to `.env.local` and your hosting environment variables, and uncomment the Resend block in `src/app/api/contact/route.ts`.

## Deploy to Vercel

1. Push this project to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Add `RESEND_API_KEY` (if using email API) under Environment Variables and click **Deploy**.
