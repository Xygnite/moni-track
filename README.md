# Moni Track 🍑

A cute money tracker, the sibling of Nutri Track (same palettes, mascot and pill nav). Log spending and income in a few seconds, move money between accounts, give categories a monthly budget and see what's left. Next.js on Vercel, Neon Postgres, its own login and an admin area.

## Run it locally

```bash
npm install
npm run dev -- -p 3001
```

With no `DATABASE_URL`, `npm run dev` uses a local database in `.pglite/` (delete the folder to start over). Put `ADMIN_USERNAME` and `ADMIN_PASSWORD` in `.env.development.local`; the first admin is created on the first login attempt. The first login asks for a currency and a first account.

```bash
npm test        # unit tests (in-memory Postgres)
npm run build   # production build
```

## Deploy to Vercel

1. `npx vercel login`, then `npx vercel link` and create the project.
2. In the Vercel dashboard: **Storage → Create → Neon** and connect it to the project. This adds `DATABASE_URL`.
3. `npx vercel env add ADMIN_USERNAME production` and `npx vercel env add ADMIN_PASSWORD production` (at least 8 characters).
4. `npx vercel deploy --prod`. The `vercel-build` script creates the tables (safe to re-run) and then builds.

## How money is stored

- Amounts are signed integers in the currency's minor units (cents; whole rupiah or yen). Negative is money out. Never floats.
- Dates are calendar dates read back as `YYYY-MM-DD` text, so they never shift with time zones.
- A transfer is two rows sharing a `transfer_id`, saved, edited and deleted together, and left out of spending and budgets.
- Account balances are opening balance + transactions, never stored.
- Each user has one currency, picked at setup (changing it would re-scale every amount).

## Where things live

- `lib/finance.ts`: accounts, categories, transactions and the month summary, every query scoped to the logged-in user
- `lib/money.ts`: parsing and formatting amounts; `lib/backup.ts`: CSV export, JSON backup and restore
- `app/(app)/`: Home, Activity, Add, Budgets, Accounts, More (settings, export), Admin
- `db/schema.sql`: tables; `scripts/migrate.mjs` applies them
- Style: palettes in `app/globals.css`, chosen by `data-theme` in `app/layout.tsx`
