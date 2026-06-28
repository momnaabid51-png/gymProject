# 🏋️ Sabna Gym — E-Commerce Storefront

Full-stack e-commerce site for commercial-grade gym equipment. Built with
**Next.js 14 (App Router, TypeScript)**, **Supabase**, **Stripe**, **Resend**
and **Tailwind CSS**.

Layout replicates the supplied home + product page references; branding uses the
purple palette (`#6E38D5` / `#440099`) from the brand spec.

## Getting started

```bash
npm install
cp .env.local.example .env.local   # fill in credentials (optional in stub mode)
npm run dev
```

Open http://localhost:3000.

> **Stub mode:** the app runs without any external credentials. Supabase, Stripe
> and Resend calls degrade gracefully — products come from `data/products.ts`,
> Stripe checkout returns a demo order, and emails are skipped. Add real keys to
> `.env.local` to enable the live backend.

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, value props, best sellers, category feature, reviews, Instagram |
| `/shop` | Product grid with category filter + sort (`?category=` supported) |
| `/products/[slug]` | Product detail — gallery, info accordions, reviews, related |
| `/cart` | Cart with quantity controls + summary |
| `/checkout` | Shipping form + Stripe **or** Cash on Delivery ($20 fee) |
| `/order-confirmation` | Success page (Stripe + COD) |
| `/auth/login` | Combined sign in / create account |
| `/account` | Profile + order history (requires login) |
| `/admin` | Isolated admin dashboard (Dashboard / Products / Orders / Customers / Settings) |

## API routes

- `POST /api/checkout` — Stripe Checkout Session (demo order in stub mode)
- `POST /api/checkout/cod` — Cash on Delivery order + emails
- `POST /api/webhooks/stripe` — Stripe webhook → save order + emails
- `GET/POST/PUT/DELETE /api/admin/products` — product CRUD
- `GET /api/admin/categories` — category list
- `GET/PUT /api/admin/orders` — order list + status update

## Database

Run `data/seed.sql` in the Supabase SQL editor to create the schema, RLS
policies and seed data.

## Branding

| Token | Value |
|---|---|
| Primary | `#6E38D5` |
| Secondary | `#440099` |
| Dark / Link | `#221551` |
| Text | `#2D2926` |
| Heading font | F37 Moon → Arial fallback |
| Button radius | 48px (pill) |
