# NUME STUDIO — Natural Vegetable-Tanned Leather Footwear (Global DTC Storefront)

Editorial minimalism & quiet-luxury global DTC e-commerce storefront uniting **PANE** visual architecture with **Hender Scheme** natural vegetable-tanned leather craftsmanship. Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Supabase Postgres (RLS)**, and **Vercel Edge CDN**.

## Core Capabilities

- **Bilingual Global Storefront (`EN | 中文`)**: Instant language toggle persisted across sessions with refined serif/sans/mono editorial typography.
- **Geo-Price Pinning & Tariff Arbitrage Header**: Live multi-market switching across **US (`$175 USD`, DDP + Klarna 4×)**, **UK (`£134 GBP`, pinned under £135 duty-free threshold, VAT included)**, **AU (`A$265 AUD`, 0% import duty)**, and **EU (`€165 EUR`, DDP tax-included)**.
- **Editorial Homepage & Interactive Patina Lab**: Launch 3-silhouette matrix (`01 / GAT Nume`, `02 / Nogi Low`, `03 / Atelier Derby`) with hover angle switch, 3-colorway swatch switcher, and draggable Day 01 → Day 90 → Day 180 patina evolution slider.
- **High-AOV Product Detail Pages (`/product/[slug]`)**: Sticky Buy Box, live `Founding Batch #01` reservation bar backed by Supabase, Unisex EU 36–46 / US M & W / CM size selector, Cross-Brand Fit Finder modal (`Nike`, `Adidas Samba`, `New Balance`, `Common Projects`), interactive 4-layer longitudinal cutaway teardown, and editorial accordions.
- **Slide-Out Cart Drawer & Stripe Integration**: DDP free-shipping unlock bar, one-click `$29` Patina Care & Cedar Starter Kit upsell (`$175 → $204`), Apple Pay / Shop Pay / Klarna 4× / Stripe Checkout API (`/api/checkout`) with Supabase order persistence.
- **Lookbook Stories & `$95` Pre-Patina Archive (`/archive`)**: Circular studio try-on recovery storefront.
- **Global Boutique B2B Wholesale Portal (`/wholesale`)**: `12–15 Pairs Boutique Starter Pack ($88/pair DDP)` margin simulator & buyer application form persisted to Supabase.
- **GEO & Stripe Compliance**: `/llms.txt`, `robots.txt` AI crawler allowlist, SSR Product/Organization JSON-LD, and Shipping/Returns/GDPR-CCPA Privacy policies.

## Supabase Database Tables

Schema migration located in [`supabase/migrations/20261228_create_nume_studio_schema.sql`](supabase/migrations/20261228_create_nume_studio_schema.sql):

- `public.nume_products` — Live Founding Batch reservation counters & geo-pinned prices (public read-only RLS).
- `public.nume_archive_items` — 1-of-1 Studio Pre-Patina Archive inventory (public read-only RLS).
- `public.nume_checkout_orders` — Validated DTC checkout session persistence (write-only public RLS, zero PII exposure).
- `public.nume_wholesale_applications` — B2B boutique stockist leads (write-only public RLS).
- `public.nume_newsletter_subscribers` — Batch #02 & Archive dispatch signups (write-only public RLS).

## Local Development

```bash
cp .env.example .env.local
npm install
npm run dev
```
