# Moni Track 🍑

A cute money tracker, the sibling of Nutri Track (same palettes, mascot and pill nav). Log spending and income in a few seconds, move money between accounts, give categories a monthly budget and see what's left. Snap a receipt and Gemini fills in the amount, shop, date and category for you to check. Next.js on Vercel, Neon Postgres, its own login and an admin area.

## Run it locally

```bash
npm install
npm run dev -- -p 3001
```

With no `DATABASE_URL`, `npm run dev` uses a local database in `.pglite/` (delete the folder to start over). Put `ADMIN_USERNAME`, `ADMIN_PASSWORD` and `ENCRYPTION_KEY` in `.env.development.local` (see `.env.example`); the first admin is created on the first login attempt. The first login asks for a currency and a first account.

```bash
npm test        # unit tests (in-memory Postgres)
npm run build   # production build
```

## Deploy to Vercel

1. `npx vercel login`, then `npx vercel link` and create the project.
2. In the Vercel dashboard: **Storage → Create → Neon** and connect it to the project. This adds `DATABASE_URL`.
3. Add the secrets (they never appear on screen). Use the **same** `ENCRYPTION_KEY` in every environment that shares the database, or the saved AI key can't be read there. In PowerShell:

   ```powershell
   $k = node -e "process.stdout.write(require('crypto').randomBytes(32).toString('base64'))"
   $k | npx vercel env add ENCRYPTION_KEY production
   $k | npx vercel env add ENCRYPTION_KEY preview
   Remove-Variable k
   npx vercel env add ADMIN_USERNAME production
   npx vercel env add ADMIN_PASSWORD production
   ```

   `ADMIN_PASSWORD` must be at least 8 characters.

4. `npx vercel deploy --prod`. Vercel runs the `vercel-build` script, which creates the tables (safe to re-run) and then builds. To migrate by hand instead: `npm run db:migrate` with `DATABASE_URL` in `.env.local`.
5. Log in as the admin, open **More → Admin → AI setup**, paste a Gemini key from [Google AI Studio](https://aistudio.google.com/apikey), **Add**, then **Test**. Until then the receipt button is hidden for everyone but admins.

Keep `ENCRYPTION_KEY` safe: if it changes, the saved AI key can't be read and must be pasted again.

## Environment variables

| Name | What |
|------|------|
| `DATABASE_URL` | Neon connection string (added by the Neon integration) |
| `ENCRYPTION_KEY` | 32 random bytes, base64. Encrypts the AI keys at rest |
| `ADMIN_USERNAME`, `ADMIN_PASSWORD` | First admin account, used only while there are no users |

## Receipts

The photo is shrunk in the browser, sent to `/api/receipt`, read by the first AI service that answers (Gemini, then any fallbacks set in Admin), and turned into a draft in the add form. Nothing is saved until you press Save, and the photo itself is never stored.

## How money is stored

- Amounts are signed integers in the currency's minor units (cents; whole rupiah or yen). Negative is money out. Never floats.
- Dates are calendar dates read back as `YYYY-MM-DD` text, so they never shift with time zones.
- A transfer is two rows sharing a `transfer_id`, saved, edited and deleted together, and left out of spending and budgets.
- Account balances are opening balance + transactions, never stored.
- Each user has one currency, picked at setup (changing it would re-scale every amount).

## Where things live

- `lib/finance.ts`: accounts, categories, transactions and the month summary, every query scoped to the logged-in user
- `lib/ai.ts`: reading receipts; `lib/ai-settings.ts`: the AI services and their encrypted keys
- `lib/money.ts`: parsing and formatting amounts; `lib/backup.ts`: CSV export, JSON backup and restore
- `app/(app)/`: Home, Activity, Add, Budgets, Accounts, More (settings, export), Admin
- `db/schema.sql`: tables; `scripts/migrate.mjs` applies them
- Style: palettes in `app/globals.css`, chosen by `data-theme` in `app/layout.tsx`
