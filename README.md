# Pattoki Nursery Farm

Premium nursery website + webstore with Admin, Staff, and Customer portals.

## Stack

- Next.js 15 · React 19 · TypeScript · Tailwind CSS
- Prisma + SQLite (local)
- Auth.js (NextAuth v5) credentials + roles
- Framer Motion / GSAP / Lenis on the public storefront

## Quick start

```bash
npm install
npx prisma db push
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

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
