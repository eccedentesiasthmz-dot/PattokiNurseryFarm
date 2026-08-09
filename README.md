# Pattoki Nursery Farm

Premium nursery website + webstore with Admin, Staff, and Customer portals.

## Stack

- Next.js 15 · React 19 · TypeScript · Tailwind CSS
- Prisma + PostgreSQL (Neon recommended for Netlify)
- Auth.js (NextAuth v5) credentials + roles
- Framer Motion / GSAP / Lenis on the public storefront

## Quick start

1. Copy `.env.example` → `.env` and set a Neon `DATABASE_URL` plus `AUTH_SECRET`.
2. Then:

```bash
npm install
npx prisma db push
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Netlify production env

SQLite will not work on Netlify. Create a free Postgres DB at [neon.tech](https://neon.tech), then set these in **Netlify → Site configuration → Environment variables**:

| Variable | Value |
|----------|--------|
| `DATABASE_URL` | Neon connection string (`?sslmode=require`) |
| `AUTH_SECRET` | Long random string (`openssl rand -base64 32`) |
| `AUTH_URL` | `https://pattokinurseryfarm.com` |
| `NEXTAUTH_URL` | `https://pattokinurseryfarm.com` |

After deploy, seed once against the production DB:

```bash
$env:DATABASE_URL="postgresql://..."; npx prisma db push; npm run db:seed
```

## Demo accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@pattokinurseryfarm.com` | `Password123!` |
| Staff | `staff@pattokinurseryfarm.com` | `Password123!` |
| Customer | `customer@example.com` | `Password123!` |

## Portals

- **Shop:** `/shop` — catalog, product detail, cart, COD / bank-transfer checkout
- **Customer:** `/account` — profile + order history
- **Staff:** `/staff` — order queue, stock & price updates, WhatsApp notify
- **Admin:** `/admin` — products, categories, orders, users, site CMS, media uploads

## Admin CMS

`/admin/content` edits hero text, contact details, bank transfer instructions, shipping fee, and more — stored in the database (falls back to `constants/` defaults).

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run db:seed` — seed users, categories, sample products
- `npm run db:reset` — reset DB and reseed

## Notes

- Payments MVP: Cash on Delivery + Bank transfer (manual confirmation)
- JazzCash / EasyPaisa / Stripe planned for a later phase
- Uploaded media lands in `public/uploads/`
- Change `AUTH_SECRET` in `.env` before production
