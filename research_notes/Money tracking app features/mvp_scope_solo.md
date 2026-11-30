# MVP Scope for a Solo-Built Personal Money Tracking App

Research date: 2026-11-30. Budget: 15 tool calls. Primary sources were fetched where possible: the Actual Budget API docs, the Actual bank-sync docs, the Cashew README and schema file, the Firefly III README and the Plaid pricing page. Several items rely on search-result snippets and are flagged as such. Statements in "Inferences" are the researcher's reasoning or general engineering knowledge and carry no source.

## 1. What successful indie/open-source finance apps include in their core vs. later

### Takeaway
The open-source apps that last (Actual, Firefly III, Cashew) all share the same core: accounts, categorized income/expense transactions, transfers, budgets, recurring items, multi-currency, and import/backup. Bank sync, rules engines, goals/loans and cross-device sync are later layers. The one VC-backed attempt that tried to do everything (Maybe Finance) was abandoned and now survives only as a community fork.

### Cited Findings
- **Cashew** (Flutter, Drift/SQL, Firebase). Its README feature list covers:
  - budgets with custom periods (monthly, weekly, daily or custom, such as a one-time travel budget), per-category spending limits inside a budget, budget history, and savings and spending goals;
  - transaction types: upcoming, subscription, repeating, borrowed and lent;
  - custom categories with icons, and "associated titles" that auto-assign a category;
  - search and filters, multiple currencies and accounts with conversion rates;
  - Google Drive backup and restore, cross-device sync, CSV and Google Sheets import, biometric lock, and a PWA build.

  Development started in September 2021. The README is written in the first person and says the author isn't accepting contributions, which points to a single maintainer (not explicitly confirmed). — [Cashew GitHub](https://github.com/jameskokoska/Cashew)
- **Firefly III** is self-hosted PHP with double-entry bookkeeping, rules for automatic transaction handling, budgets, categories, tags, piggy banks (savings goals), recurring transactions, any currency, a separate data importer, a REST API and 2FA. The author calls it "a side gig". It is mainly a one-person project, with contributors credited in THANKS.md. It "will never contact external servers until you explicitly tell it to." — [Firefly III GitHub](https://github.com/firefly-iii/firefly-iii)
- **Actual Budget.** Its data model includes accounts (on- or off-budget, closed), category groups, categories (with an income flag), payees (with a default category), rules (pre/default/post stages with conditions and actions), schedules (recurring) and split transactions. — [Actual API reference](https://actualbudget.org/docs/api/reference)
- **Actual bank sync** is optional, server-side and region-specific: Akahu (NZ), Enable Banking (EU), GoCardless (EU, "not accepting new accounts"), SimpleFIN (North America) and Pluggy.ai (Brazil). Users bring their own provider keys, and the docs warn those credentials are not covered by end-to-end encryption. — [Actual bank sync docs](https://actualbudget.org/docs/advanced/bank-sync/)
- **Maybe Finance.** Forks describe it as "now-abandoned", with a final release v0.6.0. Its main community fork is **Sure** (we-promise/sure, AGPLv3, self-hosted with Docker). An earlier repo, maybe-finance/maybe-archive, was archived on 2024-02-02 when work moved to maybe-finance/maybe. — [Sure README](https://raw.githubusercontent.com/we-promise/sure/HEAD/README.md); [maybe-archive](https://github.com/maybe-finance/maybe-archive). (I could not confirm the exact date the main maybe-finance/maybe repo stopped development from a primary source.)
- **Lunch Money** (indie budgeting SaaS, Show HN 2019). The founder's retrospective advises: "Don't assume what is and isn't important to your users. Focus on an MVP and wait for feedback." Her other lessons:
  - holding off on a mobile app turned out right;
  - charging too little was a mistake;
  - free trials that run too long cause problems;
  - 20% of surveyed users cited her being an indie developer as a reason they loved the app.

  (Details come from a search summary of the post.) — [Lunch Money mistakes post](https://cur.at/dp09lbE?m=web)
- **Trya** (privacy-first budgeting app). The solo founder reports rebuilding it three times and having few paying users after 8 months. In August 2025 they committed to mobile because budgeting "actually lives for most people" in their pocket. — [dev.to: Trya](https://dev.to/remibuchaillat/what-i-learned-building-a-privacy-first-budgeting-app-for-8-months-before-getting-5-paying-users-4m29)

### Inferences
- The common core across Actual, Firefly and Cashew: accounts, transactions, categories (often hierarchical), transfers, budgets, recurring/scheduled items and import/export. Rules engines, goals/piggy banks, loans/debts, bank sync and multi-device sync are the "later" layer.
- Cashew shows that a solo developer can ship a polished feature set with a local SQL database plus file-based (Google Drive) backup before building any real server sync.
- Mobile is where quick-add happens. For a web app, make the PWA installable and get the add-transaction flow working on mobile early.

### Gaps
- I did not research the feature timelines of Toshl, Money Manager (Realbyte), Bluecoins, Spendee or Ivy Wallet, so I have no sourced "launched with vs. added later" history for them.
- I did not verify Actual Budget's origin story (James Long's commercial product, open-sourced in 2022) in this session.
- Ivy Wallet's repo status and schema were not checked.

## 2. Core data model (how the open-source apps model it)

### Takeaway
Use integer minor units, a date-only `YYYY-MM-DD` string for the transaction date, one row per transaction per account, transfers as two linked rows, splits as parent plus children summing to the parent, and recurring items as a schedule/template entity separate from transactions. Actual's documented model is the cleanest template for a JS/TS app.

### Cited Findings
- **Actual primitives.** "A currency amount is an integer: the value multiplied by 100, whatever the currency." Examples: `$120.30` → `12030`. Dates are `YYYY-MM-DD` strings, months are `YYYY-MM`, and IDs are UUID strings. — [Actual API reference](https://actualbudget.org/docs/api/reference)
- **Actual Transaction fields:** `account`, `date`, `amount`, `payee`, `imported_payee` (raw bank description), `category`, `notes`, `imported_id` (bank ID used for dedupe), `transfer_id` (the matching transaction in the other account), `cleared`, and `subtransactions`. — [Actual API reference](https://actualbudget.org/docs/api/reference)
- **Actual splits.** A parent has `is_parent: true`. Children carry `parent_id` and `is_child: true`. The parent amount "should equal the sum of all subtransaction amounts". If it does not, the API call still succeeds but the app shows an error. — [Actual API reference](https://actualbudget.org/docs/api/reference); [actualpy docs](https://actualpy.readthedocs.io/en/latest/API-reference/queries/)
- **Actual transfers** are modeled through special transfer payees (`Payee.transfer_acct`). Creating one produces a transaction in both accounts, linked by `transfer_id`. — [Actual API reference](https://actualbudget.org/docs/api/reference)
- **Actual Schedule/RecurConfig:**
  - `frequency` is daily, weekly, monthly or yearly, with an `interval` and `patterns`;
  - `skipWeekend` and `weekendSolveMode` (before/after) handle weekends;
  - `endMode` is never, after_n_occurrences or on_date;
  - `posts_transaction` decides whether the schedule creates transactions automatically;
  - `amountOp` is is, isapprox or isbetween, which lets the app match imported transactions to a schedule.

  — [Actual API reference](https://actualbudget.org/docs/api/reference)
- **Cashew schema** (tables.dart, schema v46):
  - **Wallets:** each has its own `currency`, plus `decimals` (default 2).
  - **Transactions:** `amount` is a **RealColumn (floating-point double)**, with a boolean `income` flag. They also have `categoryFk` and `subCategoryFk`, a `pairedTransactionFk` self-reference (likely used for transfers), and recurrence fields on the transaction itself (`periodLength`, `reoccurrence`, `endDate`, `originalDateDue`, `paid`, `skipPaid`). A `type` enum covers upcoming, subscription, repetitive, credit and debt.
  - **Categories:** hierarchical through `mainCategoryPk`, with an `income` flag.
  - **Budgets:** carry `periodLength`, `reoccurrence`, category include/exclude lists and per-category limits.
  - **Other tables:** `AssociatedTitles` (title → category rules) and `DeleteLogs` (tombstones for sync).
  - No split-transaction table was visible, and dates use Drift `dateTime()` with no explicit timezone handling.

  — [Cashew tables.dart](https://github.com/jameskokoska/Cashew/blob/main/budget/lib/database/tables.dart)
- **Firefly III** uses double-entry accounting. Its README mentions categories, tags, budgets, piggy banks and recurring transactions. — [Firefly III GitHub](https://github.com/firefly-iii/firefly-iii). (The docs page on transaction types and splits returned HTTP 403, so its journal/group model is not covered here.)

### Inferences
Suggested minimal MVP schema, based on Actual's model:

- `accounts(id, name, type, currency, archived)`
- `categories(id, name, parent_id NULL, kind 'expense'|'income', archived)`
- `transactions(id, account_id, date TEXT 'YYYY-MM-DD', amount INTEGER signed minor units, category_id NULL, payee TEXT, notes, transfer_id NULL, parent_id NULL, imported_id NULL, created_at UTC)`
- `budgets(id, category_id, month 'YYYY-MM', amount INTEGER)`
- `recurring(id, template fields, rrule-ish config, next_date)`

Design notes:
- Use a signed amount (negative = outflow) rather than Cashew's separate `income` boolean. Sums then just work, and income/expense is derived from the sign or the category kind.
- Treat the Cashew-style recurring-on-the-transaction design (flags on the row itself) as the simpler but messier option. A separate schedule table, as in Actual, keeps the transactions table clean.
- Defer tags and payee entities: a free-text payee is fine for the MVP. Splits can be added later without a migration if `parent_id` exists from day one.

### Gaps
- Ivy Wallet's and Firefly III's actual table schemas were not fetched.
- I found no primary source on how Actual stores amounts internally (the API is integers; internal storage is assumed to match).

## 3. Technical pitfalls specific to money apps

### Takeaway
The biggest correctness traps are float amounts, local-time date shifting, transfers counted as income/expense, splits that don't sum, recurring items that duplicate or skip, and CSV import without dedupe. Actual's documented choices (integer ×100, date-only strings, a linked transfer pair, `imported_id`) defuse most of them. Cashew's double-typed `amount` is a counterexample that apparently works for display but is riskier for sums.

### Cited Findings
- **Integer amounts.** Actual stores every amount as an integer ×100 "whatever the currency". — [Actual API reference](https://actualbudget.org/docs/api/reference)
- **Float amounts.** Cashew stores `amount` as a double and records `decimals` per wallet for display only. — [Cashew tables.dart](https://github.com/jameskokoska/Cashew/blob/main/budget/lib/database/tables.dart)
- **Split integrity.** Actual allows mismatched splits through the API but flags them in the UI. — [Actual API reference](https://actualbudget.org/docs/api/reference)
- **Import dedupe.** Actual keeps `imported_id` (the bank's unique ID) to avoid duplicates, and `imported_payee` to keep the raw description separate from the cleaned payee. — [Actual API reference](https://actualbudget.org/docs/api/reference)
- **Recurring edge cases** that Actual models explicitly: weekend handling (`skipWeekend`, `weekendSolveMode`), end conditions, approximate amounts for matching, and whether a schedule auto-posts. — [Actual API reference](https://actualbudget.org/docs/api/reference)
- **Deletes and sync.** Cashew keeps a `DeleteLogs` table so deletes propagate across devices. — [Cashew tables.dart](https://github.com/jameskokoska/Cashew/blob/main/budget/lib/database/tables.dart)

### Inferences
These come from general engineering knowledge, not from fetched sources.

- **Floats:** `0.1 + 0.2 !== 0.3` in JS. Store integers, parse user input as a string into minor units, and format with `Intl.NumberFormat`.
  - Note that ×100 is wrong for zero-decimal currencies (JPY) and three-decimal ones (KWD, BHD). Actual simply uses ×100 for everything. For multi-currency, store each currency's minor-unit exponent (ISO 4217), or follow Actual's simplification.
  - Use BigInt or a small library such as dinero.js only if amounts could exceed `Number.MAX_SAFE_INTEGER` (about 9×10^13 dollars at 2 decimals), which won't happen for personal finance.
- **Dates:** `new Date('2026-03-01')` parses as UTC midnight and displays as Feb 28 in the Americas.
  - Store the transaction date as a plain `YYYY-MM-DD` string, the user's local calendar date. Store only audit timestamps (`created_at`) as UTC.
  - Do month bucketing on the string prefix (`date LIKE '2026-03%'`).
  - Recurring "monthly on the 31st" needs a rule: clamp to the last day of the month.
- **Transfers:** with single-entry, one row per account side, mark both sides with a shared `transfer_id` and exclude them from income/expense reports and budgets. Forgetting this inflates both spending and income. Full double-entry (Firefly) is more correct but heavier on UX. Actual's linked-pair approach is the pragmatic middle.
- **Multi-currency:**
  - Keep the native currency per account.
  - Convert only for display or aggregation, using a stored rate per date, and never overwrite the original amount.
  - Cross-currency transfers need two amounts, one on each side.
  - Defer to post-MVP unless the target user needs it; Cashew and Firefly both support it.
- **Recurring generation:** generate idempotently from `next_date`. Either materialize "upcoming" rows (Cashew style) or compute virtual occurrences (Actual style), and make catch-up after the app was closed for weeks deterministic, with no duplicates.
- **CSV import:**
  - Banks vary in delimiter, decimal comma vs. point, date format (DD/MM vs. MM/DD), a single signed amount column vs. separate debit/credit columns, and encoding/BOM. A column-mapping step plus a preview is the minimum.
  - Dedupe by hashing (date, amount, description) when no bank ID exists.
- **Export/backup:** a full JSON export plus a CSV of transactions is cheap and builds user trust. It is also the escape hatch for a local-first app.

### Gaps
- I found no fetched source on timezone bugs in specific finance apps, or on recommended JS money libraries; these points are general knowledge only.
- Firefly's double-entry documentation was blocked (403).

## 4. Bank sync options for indie developers (2025-26)

### Takeaway
Bank sync is region-fragmented, needs API credentials or contracts, and its credentials sit outside any end-to-end encryption, so starting manual-first is the rational default.

| Provider | Region | Cost to the developer | Notes |
|---|---|---|---|
| GoCardless Bank Account Data (ex-Nordigen, free tier) | EU | — | Closed to new signups |
| SimpleFIN Bridge | US | $0 | The end user pays |
| Teller | US | Free up to 100 live connections | Paid beyond that |
| Plaid | US/CA free trial | Pay-as-you-go | Enterprise-style pricing |
| Enable Banking | EU | Custom pricing | Main EU route used by Actual |

### Cited Findings
- **GoCardless Bank Account Data:**
  - Actual's docs list it as "not accepting new accounts". — [Actual bank sync docs](https://actualbudget.org/docs/advanced/bank-sync/)
  - A July 2026 dev.to post says the signup page blocks all new integrations while existing users continue. The author is affiliated with the competitor open-banking.io. — [dev.to](https://dev.to/johnfrandsen/gocardless-bank-account-data-alternatives-what-to-use-when-signups-are-disabled-326d)
  - GoCardless's own announcement page points new users to sales. — [GoCardless announcement](https://gocardless.com/bank-account-data/announcement)
  - The exact cutoff date was not found.
- **EU alternatives** listed in that post: open-banking.io (free tier, paid around €3/month, author-affiliated), Tink, Plaid, Yapily and Enable Banking. All except open-banking.io require an eIDAS certificate, per the post, and have custom or enterprise pricing. — [dev.to](https://dev.to/johnfrandsen/gocardless-bank-account-data-alternatives-what-to-use-when-signups-are-disabled-326d)
- **SimpleFIN Bridge (US):**
  - The end user pays, and developers need no API key; the user generates a setup token. — [SimpleFIN developer guide](https://beta-bridge.simplefin.org/info/developers)
  - Pricing is quoted two ways: "$1.50 + tax per month or $15/year" for up to 25 institutions and 25 apps ([beta-bridge](https://beta-bridge.simplefin.org/)), and 50¢ per bank per month billed quarterly ([bridge.simplefin.org](https://bridge.simplefin.org)). These conflict, and the current price is unresolved.
  - An integrator reports data refreshes about once every 24 hours. — [Sure SimpleFIN docs](https://www.mintlify.com/we-promise/sure/integrations/simplefin)
- **Teller (US):**
  - The homepage says the developer tier includes 100 live connections free. — [Teller](https://teller.io/)
  - Rutter's docs describe it as a hard limit of 100 enrollments, after which you contact sales. — [Rutter Teller guide](https://docs.rutter.com/platforms/banking/teller)
  - A third-party article lists $0.30 per enrollment per month for Transactions, unverified. — [startupik](https://startupik.com/bank-data-api-cost-startup-2026/)
  - The official pricing URL returned 404.
- **Plaid:**
  - Pay as You Go costs $0/month with usage billed and no minimum. Growth is an annual commitment; Custom is negotiated.
  - Sandbox is "always free", and the free trial with live data covers only the US and Canada.
  - No per-account Transactions fee is published on the pricing page.

  — [Plaid pricing](https://plaid.com/pricing/)
- **Actual's bank sync** needs its self-hosted server, and provider secrets are stored server-side without E2EE. — [Actual bank sync docs](https://actualbudget.org/docs/advanced/bank-sync/)

### Inferences
- **Why manual-first:**
  1. No single provider covers all regions.
  2. The best indie-friendly EU free tier (GoCardless) is closed.
  3. Aggregator credentials force a server and break a pure local-first or E2EE story.
  4. Sync brings its own costs: matching, dedupe and pending-vs-posted handling.
- CSV import gives about 80% of the benefit for near-zero cost.
- If sync is added later, SimpleFIN (the user pays, US) or Teller (100 free, US) are the cheapest indie paths. For the EU, Enable Banking or newer small providers are the options.

### Gaps
- SaltEdge pricing and availability were not researched.
- Plaid's per-product unit prices and Teller's official paid rates were not confirmed from primary pages.
- The exact date GoCardless closed signups was not found.

## 5. Security and privacy basics

### Takeaway
The successful open-source apps lean on local or self-hosted data, optional E2EE and app lock rather than heavy auth. For a solo web MVP, the lowest-risk path is local-first storage with export, or a hosted backend using a proven auth provider. Never store bank credentials yourself.

### Cited Findings
- Firefly III is self-hosted, offers 2FA, and "will never contact external servers until you explicitly tell it to." — [Firefly III GitHub](https://github.com/firefly-iii/firefly-iii)
- Cashew offers a biometric lock, Google login, and Google Drive backup. — [Cashew GitHub](https://github.com/jameskokoska/Cashew)
- Actual's bank-sync secrets live on the server and are not covered by its end-to-end encryption. This implies the budget data itself can be E2EE but third-party tokens cannot. — [Actual bank sync docs](https://actualbudget.org/docs/advanced/bank-sync/)
- Several 2025-26 solo developers market "zero backend / offline / no tracking" as a feature. — [dev.to: zero backend](https://dev.to/maxxmini/i-built-a-finance-app-with-zero-backend-heres-what-i-learned-after-2-weeks-5dih); [dev.to: 100% offline](https://dev.to/mrvampcruz/i-shipped-a-100-offline-personal-finance-app-as-a-solo-dev-heres-the-full-stack-jnm). (These are titles and snippets only; I did not read the posts.)

### Inferences
- **Option A: local-first.** Keep data in the browser with IndexedDB or SQLite-WASM/OPFS. This means no auth, no server and no breach surface.
  - Main risks: browser storage can be evicted, so request `navigator.storage.persist()`, and data loss if the user clears site data. Export/backup is therefore mandatory.
- **Option B: hosted.** Use a managed auth provider instead of rolling your own password storage. Add row-level authorization (every query scoped by `user_id`), HTTPS only, encrypted backups and a no-third-party-analytics stance.
- Client-side encryption (WebCrypto with a passphrase-derived key) is a post-MVP differentiator.
- Collect no bank login credentials, ever.

### Gaps
- No primary security guidance (e.g., OWASP) was fetched for this question.

## 6. Highest value-per-effort MVP features

### Takeaway
- **Must-have:** quick-add, accounts, categories, transaction list with edit/delete/filter, transfers, monthly per-category budget vs. actual, a simple monthly dashboard, and CSV/JSON export.
- **Nice-to-have:** recurring items, CSV import, splits, search, dark mode/PWA.
- **Later:** multi-currency, bank sync, rules/auto-categorization, goals, multi-device sync, debts/loans.

### Cited Findings
- The Lunch Money founder: "Focus on an MVP and wait for feedback." — [Lunch Money mistakes post](https://cur.at/dp09lbE?m=web)
- Cashew's auto-category-by-title (`AssociatedTitles`) and Actual's payee default category plus rules show that auto-categorization is a valued but secondary feature. Both apps built it on top of the core. — [Cashew tables.dart](https://github.com/jameskokoska/Cashew/blob/main/budget/lib/database/tables.dart); [Actual API reference](https://actualbudget.org/docs/api/reference)
- Every app surveyed (Cashew, Firefly, Actual) includes budgets, recurring/scheduled items and some form of import, so these are table stakes for an eventual v1, though not necessarily for day one. — [Cashew GitHub](https://github.com/jameskokoska/Cashew); [Firefly III GitHub](https://github.com/firefly-iii/firefly-iii); [Actual API reference](https://actualbudget.org/docs/api/reference)

### Inferences
Proposed prioritization:

| Priority | Feature | Why / effort |
|---|---|---|
| Must | Quick-add transaction (amount first, category, date defaulting to today, account) | The core habit loop; low effort; must work on a phone |
| Must | Accounts + balances | Low effort; derived by summing transactions |
| Must | Categories (seeded defaults, income/expense, optional parent) | Low effort |
| Must | Transaction list with filter by month/category/account, edit, delete | Low effort |
| Must | Transfers between accounts (linked pair, excluded from reports) | Medium effort; getting it wrong corrupts every report |
| Must | Monthly budget per category vs. actual | Medium effort; the key "budgeting" value |
| Must | Dashboard: month spend vs. income, spend by category (one donut or bar) | Low to medium effort |
| Must | Export (CSV + full JSON backup/restore) | Low effort; essential if local-first |
| Nice | Recurring transactions / subscriptions | Medium effort; date edge cases |
| Nice | CSV import with column mapping and dedupe | Medium effort; replaces bank sync |
| Nice | Split transactions | Medium effort; add `parent_id` to the schema now |
| Nice | Search, tags, notes | Low effort |
| Later | Multi-currency + FX rates | High effort |
| Later | Rules / auto-categorize by payee | Medium effort |
| Later | Goals/savings, debts/loans | Medium effort |
| Later | Multi-device sync, E2EE | High effort |
| Later | Bank sync (SimpleFIN / Teller / Enable Banking) | High effort, plus regional, legal and cost questions |

Rollover/envelope budgeting (the YNAB/Actual style) is a deliberate product choice, not a default. A simple monthly limit per category is far cheaper to build and explain.

### Gaps
- No quantitative data (usage analytics or surveys) was found ranking which features drive retention in budgeting apps. The prioritization above is judgment based on the feature overlap of the surveyed apps.
