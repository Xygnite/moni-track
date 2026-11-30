# Competitor Feature Comparison: Personal Money Management / Expense Tracking Apps (state as of late 2026)

Research date: 2026-11-30. Prices change often and third-party sources disagree; official pages were preferred where they could be fetched. Where a fact came only from a search-result snippet (not a fetched page), that is noted.

## 1. What core features does each app offer, and how does each position itself?

### Takeaway
The market splits into: (a) method-driven budgeters (YNAB, Goodbudget, Actual Budget), (b) all-in-one "financial dashboard" aggregators (Monarch, Copilot, Simplifi, Lunch Money), (c) spend-control / subscription-savings apps (Rocket Money, PocketGuard), (d) global, multi-currency, manual-friendly trackers (Wallet by BudgetBakers, Spendee), and (e) free investment/net-worth dashboards (Empower). Mint is gone (March 2024); Intuit pushed users to Credit Karma, which lacks budgeting.

### Cited Findings
**YNAB**
- Zero-based "YNAB Method" ("give every dollar a job"), targets for savings/expenses, unlimited categories, move money between categories, assign money to future months, "Cost to Be Me" planning tool, debt calculator / debt paydown plan — [YNAB llms.txt](https://www.ynab.com/llms.txt)
- Reports: net worth, spending, income, expenses, age of money — [YNAB llms.txt](https://www.ynab.com/llms.txt). Note: some 2026 roundups claim YNAB has "no net worth tracking"; this is contradicted by YNAB's own page — [search roundup set incl. Forbes Advisor](https://www.forbes.com/advisor/banking/best-budgeting-apps/) vs [YNAB llms.txt](https://www.ynab.com/llms.txt)
- Loan planner "calculates how much interest and time you'll save for every extra dollar you put toward debt" — [YNAB features](https://ynab.com/features) (via search snippet)
- Positioning: best for people wanting to be intentional with a zero-based strategy; steep learning curve — [Forbes Advisor](https://www.forbes.com/advisor/banking/best-budgeting-apps/) (via search snippet)

**Monarch Money**
- Core vs Plus tiers; Plus adds forecasting tools, tracking multiple income sources "like a small business," deeper investment analysis — [Monarch pricing](https://www.monarch.com/pricing)
- Positioning: couples/households; combines both partners' accounts; broad coverage (net worth, investments, dashboards) — 2026 comparison roundups (search snippets), e.g. [Asian Efficiency](https://www.asianefficiency.com/technology/copilot-money-vs-monarch-vs-ynab/)
- AI assistant answering plain-English questions about money; tier placement disputed (one source says Core includes it, a competitor says it requires paid subscription) — [WalletGrower](https://walletgrower.com/blog/monarch-money-review-2026); [Waypoint (competitor)](https://waypointbudget.com/monarch-alternative)
- Reviewers say investment features lag Quicken — [Penny Hoarder](https://www.thepennyhoarder.com/budgeting/monarch-money-review/) (via search snippet)

**Copilot Money**
- Links bank, credit card, investment and crypto accounts; AI auto-categorization; budgets with rollover; recurring bill/subscription detection; monthly cash flow; net worth across stocks, crypto, real estate; built-in "money assistant" (AI); "privacy-first" — [Copilot llms.txt](https://copilot.money/llms.txt)
- Not affiliated with Microsoft/GitHub Copilot — [Copilot llms.txt](https://copilot.money/llms.txt)
- Positioning: Apple users wanting automation / passive tracking — [Asian Efficiency](https://www.asianefficiency.com/technology/copilot-money-vs-monarch-vs-ynab/) (via search snippet)

**Rocket Money**
- Free: credit score, mobile app; Premium: unlimited budgets, subscription cancellation concierge, credit report monitoring, net worth, Smart Savings/goals, shared accounts, CSV export, desktop web, iOS widget, custom dashboard; Premium+: bill negotiation at no extra cost + "Rowan" AI assistant — [Rocket Money cost page](https://www.rocketmoney.com/learn/personal-finance/how-much-does-rocket-money-cost)
- As of Nov 2, 2026, bill negotiation is exclusive to Premium+ — [Rocket Money help center](https://help.rocketmoney.com/en/articles/2217739-how-much-does-rocket-money-cost) (via search snippet)

**PocketGuard**
- Core "In My Pocket" safe-to-spend number computed from income, bills, savings goals, ongoing expenses — [Penny Hoarder review](https://www.thepennyhoarder.com/budgeting/pocketguard-review/) (via search snippet)
- Debt payoff plan (Plus): link debts, set extra monthly payment, get payoff timeline; snowball and avalanche supported — [Penny Hoarder review](https://www.thepennyhoarder.com/budgeting/pocketguard-review/) (via search snippet)
- "Pace" feature for Plus on iPhone (Android "expected later in 2026") — [PocketGuard blog](https://pocketguard.com/blog/pocketguard-vs-rocket-money/) (via search snippet)
- Bill negotiation: one comparison site says PocketGuard added it; PocketGuard's own blog said it had none — unconfirmed — [FinCompareLab](https://www.fincomparelab.com/comparisons/pocketguard-vs-rocket-money/) vs [PocketGuard blog](https://pocketguard.com/blog/pocketguard-vs-rocket-money/)

**Goodbudget**
- Digital envelope budgeting; free plan: 20 envelopes (10 regular + 10 for goals/annual expenses), 1 account, 2 devices, 1 year history — [FinCompareLab](https://www.fincomparelab.com/guides/goodbudget-budget-planner-guide/); [Get Finny](https://getfinny.app/blog/goodbudget-pricing-2026) (via search snippets)

**Spendee**
- Wallets (incl. shared wallets), budgets, bank sync on Premium; claims 2,500+ institutions — [Millennial Money](https://millennialmoney.com/spendee-review); [MakerStack](https://makerstack.co/reviews/spendee-review/) (via search snippets)

**Wallet by BudgetBakers**
- "Smart budgeting, expense tracking, bank synchronization"; "15K+ bank connections"; 50 languages; ISO 27001, GDPR; 14M+ downloads — [BudgetBakers homepage](https://budgetbakers.com/en/)
- App Store listing claims 4,000 participating banks; automatic bank updates are Premium — [App Store](https://apps.apple.com/us/app/id1032467659) (via search snippet). Conflicts with the homepage's "15K+" (possibly different counting: connections vs banks).

**Actual Budget (open source)**
- Envelope budgeting and "tracking budget" modes; docs for self-hosting, sync and data safety, developer APIs; community-maintained on GitHub, funded via Open Collective — [Actual docs](https://actualbudget.org/docs/)

**Lunch Money**
- Web-first; multi-currency with home-currency totals; bank sync + CSV + manual; crypto portfolio tracker; rules engine; categories + color-coded tags; split/group transactions; recurring expenses; net worth; calendar view; analytics query tool; monthly stats/trends; unlimited collaborators; developer API; 2FA + encryption at rest — [Lunch Money features](https://lunchmoney.app/features)

**Simplifi by Quicken**
- "Spending Plan" built from actual income and bills, plannable up to 12 months ahead; automatic recurring detection into bills & subscriptions list; Projected Cash Flow up to 12 months with what-if scenarios; watchlists — [Quicken Simplifi](https://www.quicken.com/products/simplifi/); [Quicken Spending Plan](https://quicken.com/features/manage-your-budget) (via search snippets)
- Has an "AI Assist" product page — [Quicken Simplifi AI Assist](https://www.quicken.com/products/simplifi-ai-assist/) (title only; details not fetched)
- No zero-based/envelope budgeting; no built-in snowball/avalanche — [Penny Hoarder Simplifi review](https://www.thepennyhoarder.com/budgeting/simplifi-app/) (via search snippet)

**Empower Personal Dashboard (ex-Personal Capital)**
- Free net worth, cash flow, investment, retirement tools; portfolio analysis, fee analyzer, retirement planner; budgeting is basic — [NerdWallet](https://www.nerdwallet.com/finance/learn/empower-personal-dashboard-budget-app-review); [SuperMoney](https://www.supermoney.com/reviews/money-management/empower-budgeting-app); [Making Sense of Cents](https://www.makingsenseofcents.com/2025/03/empower-review.html) (via search snippets)
- Monetization: upsell to Personal Strategy managed service ($100,000 minimum, 0.89%/yr) — [Penny Hoarder Empower review](https://www.thepennyhoarder.com/budgeting/empower-app-review/) (via search snippet)

**Mint (discontinued) and replacements**
- Mint shut down March 23, 2024 (originally announced for Jan 1, 2024); Intuit moved users to Credit Karma, which can import linked accounts, balances, net-worth history and 3 years of transactions but lacks Mint-style budget tracking — [NerdWallet](https://www.nerdwallet.com/article/finance/mint-app-closing-what-it-means-how-to-pick-a-new-budget-service); [Bloomberg](https://www.bloomberg.com/news/articles/2023-11-01/intuit-winds-down-personal-finance-app-mint-shifts-users-to-credit-karma)
- Mint had 3.6M active users in 2021 — [Bloomberg](https://www.bloomberg.com/news/articles/2023-11-01/intuit-winds-down-personal-finance-app-mint-shifts-users-to-credit-karma) (via search snippet)
- Rocket Money aggressively marketed itself and offered Mint-data import — [Rocket Money](https://www.rocketmoney.com/learn/personal-finance/mint-app-shutting-down) (vendor claim)

### Inferences
- "Mint replacements" in practice = Monarch, Copilot, Rocket Money, Simplifi, Empower (free), plus Credit Karma as the default-but-weak path. No migration statistics exist.
- AI assistants are becoming a premium-tier lever in 2026 (Rocket Money Rowan on Premium+, Copilot assistant, Monarch AI, Simplifi AI Assist).

### Gaps
- No public data on where ex-Mint users actually moved.
- Monarch AI tier placement and Simplifi AI Assist capabilities not confirmed from official docs.

## 2. Budgeting methodology per app

### Takeaway
Five distinct models: zero-based/envelope (YNAB, Goodbudget, Actual envelope mode), category limits with rollover (Copilot, Monarch Category mode, Lunch Money, Spendee, Wallet), "flex" fixed/flexible/non-monthly (Monarch Flex), single "safe-to-spend" number (PocketGuard In My Pocket, Simplifi Spending Plan), and essentially no budget/net-worth-first (Empower, Credit Karma).

### Cited Findings
- YNAB: zero-based, targets, assign to future months, age of money — [YNAB llms.txt](https://www.ynab.com/llms.txt)
- Goodbudget: envelope; free tier separates 10 regular vs 10 goal/annual envelopes — [FinCompareLab](https://www.fincomparelab.com/guides/goodbudget-budget-planner-guide/)
- Actual Budget: envelope budgeting (recommended for newcomers) or tracking budget — [Actual docs](https://actualbudget.org/docs/)
- Monarch: Flex and Category budgeting on both plans; Flex is the default, switchable in Budget settings — [Finder](https://www.finder.com/budgeting/monarch-app-review) (via search snippet). Rollover in Monarch not confirmed in this session.
- Copilot: budgets with rollover — [Copilot llms.txt](https://copilot.money/llms.txt)
- PocketGuard: "In My Pocket" = income minus bills, savings goals and ongoing expenses — [Penny Hoarder](https://www.thepennyhoarder.com/budgeting/pocketguard-review/)
- Simplifi: Spending Plan derived from income and recurring bills, planned up to a year ahead; no zero-based/envelope — [Quicken](https://quicken.com/features/manage-your-budget); [Penny Hoarder](https://www.thepennyhoarder.com/budgeting/simplifi-app/)
- Rocket Money: total and category budgets (unlimited on Premium; none on Free per official table) — [Rocket Money](https://www.rocketmoney.com/learn/personal-finance/how-much-does-rocket-money-cost)
- Empower: budget generator/tracker, "not as detailed" as dedicated apps — [Making Sense of Cents](https://www.makingsenseofcents.com/2025/03/empower-review.html)

### Inferences
- "Safe to spend" single-number UX is a differentiator for spend-control apps; zero-based remains a niche-but-loyal methodology. Supporting more than one mode (Monarch Flex/Category, Actual envelope/tracking) is an emerging pattern.

### Gaps
- Exact rollover behavior (positive/negative carryover) per app not verified for Monarch, Lunch Money, Spendee, Wallet.
- Lunch Money budgeting method detail (category budgets assumed) not confirmed beyond "create a personal budget."

## 3. Data input: bank sync providers, manual, file import, receipts, SMS/email parsing

### Cited Findings
- Monarch: Plaid, Finicity and MX, auto-selects the best provider per institution, user can switch — [Finder/NerdWallet reviews](https://www.finder.com/budgeting/monarch-app-review) (via search snippet)
- YNAB: linked accounts auto-import; manual import also supported; provider/countries not named on page — [YNAB llms.txt](https://www.ynab.com/llms.txt)
- Actual Budget bank sync (requires actual-server, user brings own API keys): Akahu (NZ), Enable Banking (Europe), GoCardless BankAccountData (Europe, not accepting new accounts), SimpleFIN Bridge (North America), Pluggy.ai (Brazil) — [Actual bank sync docs](https://actualbudget.org/docs/advanced/bank-sync)
- Lunch Money: bank sync, CSV upload, manual entry, developer API for programmatic import — [Lunch Money features](https://lunchmoney.app/features)
- Goodbudget: free = manual or upload bank transaction history; Premium = bank sync for US banks; pending transactions added March 2026 — [FinCompareLab](https://www.fincomparelab.com/guides/goodbudget-budget-planner-guide/); [Get Finny](https://getfinny.app/blog/goodbudget-pricing-2026)
- Wallet: bank sync (Premium), daily syncing, CSV/XLS/XLSX/OFX import via web app — [Expatica](https://www.expatica.com/lu/finance/money-management/best-budgeting-apps-luxembourg-2174850/); user reviews report failed connections with specific Canadian/Australian banks — [App Store](https://apps.apple.com/us/app/id1032467659)
- Spendee: bank sync is Premium-only; 2,500+ institutions; Capterra users report sync "almost never works" — [Millennial Money](https://millennialmoney.com/spendee-review); [Capterra](https://www.capterra.com/p/238829/Spendee/reviews/)
- Simplifi: "Over 14,000 financial institutions" (page title) — [Quicken Simplifi](https://quicken.com/simplifi)
- Copilot: links bank, card, investment, crypto accounts — [Copilot llms.txt](https://copilot.money/llms.txt)
- Rocket Money: CSV export on Premium only — [Rocket Money](https://www.rocketmoney.com/learn/personal-finance/how-much-does-rocket-money-cost)

### Inferences
- US apps (Monarch, Copilot, Rocket Money, PocketGuard, Simplifi, Empower) are built on US aggregators; global apps (Wallet, Spendee, Actual via Enable Banking/GoCardless) rely on EU open-banking aggregators. Bank-sync reliability is the most common complaint across all apps.
- GoCardless closing new BankAccountData sign-ups is a notable 2025-26 change in the free EU open-banking landscape (affects Actual and other indie apps).

### Gaps
- Unverified (prior knowledge, not confirmed this session): Copilot uses Plaid/Finicity/MX; YNAB direct import uses Plaid/MX in US/Canada and TrueLayer/GoCardless-type providers in UK/EU; Spendee uses Salt Edge; Rocket Money/PocketGuard use Plaid/Finicity. No source found naming Spendee or Wallet aggregators.
- Receipt scanning and SMS/email parsing: no source in this session confirmed either for any of the listed apps. (Prior knowledge suggests Wallet and Spendee allow attaching photos to records; SMS parsing is mainly a feature of India-focused apps not in this list.) Treat as a likely gap/differentiator opportunity.
- Whether Monarch/Copilot support CSV import was not verified this session.

## 4. Organization: categories, tags, rules, splits, multi-currency, accounts, transfers

### Cited Findings
- Lunch Money: flexible categories, color-coded tags, rules engine, split/group transactions, multi-currency with home-currency conversion — [Lunch Money features](https://lunchmoney.app/features)
- Copilot: AI auto-categorization — [Copilot llms.txt](https://copilot.money/llms.txt)
- YNAB: unlimited categories, pinned categories — [YNAB llms.txt](https://www.ynab.com/llms.txt)
- Wallet: 50 languages; multi-wallet/global focus — [BudgetBakers](https://budgetbakers.com/en/)
- Spendee: wallets incl. shared wallets — [MakerStack](https://makerstack.co/reviews/spendee-review/)
- Rocket Money: budget categories unlimited only on Premium — [Rocket Money](https://www.rocketmoney.com/learn/personal-finance/how-much-does-rocket-money-cost)
- Goodbudget free: 20-envelope cap is the primary paywall — [FinCompareLab](https://www.fincomparelab.com/guides/goodbudget-budget-planner-guide/)

### Inferences
- Rules/auto-categorization and splits are table stakes for paid aggregators; true multi-currency is a differentiator held mainly by Lunch Money, Wallet, Spendee (and Actual via workarounds).

### Gaps
- Not verified this session: YNAB/Monarch/Copilot splits and rules (prior knowledge: all three support splits and rules; YNAB has no native multi-currency; Monarch and Copilot are USD-centric); Actual Budget rules/splits/schedules (prior knowledge: rules, splits, schedules exist; multi-currency limited); Wallet/Spendee labels/tags and transfer handling.

## 5. Insights: reports, net worth, cash flow, forecasting, recurring detection, bills, goals, debt payoff

### Cited Findings
- YNAB: net worth, spending, income/expense, age of money reports; targets; debt paydown plan/loan planner — [YNAB llms.txt](https://www.ynab.com/llms.txt); [YNAB features](https://ynab.com/features)
- Monarch Plus: forecasting tools, deeper investment analysis — [Monarch pricing](https://www.monarch.com/pricing); Plus reportedly also retirement forecasting, estate planning, coaching (single source) — [WalletGrower](https://walletgrower.com/blog/monarch-money-review-2026)
- Copilot: recurring detection, cash flow, net worth incl. real estate and crypto — [Copilot llms.txt](https://copilot.money/llms.txt); web app lacks goals tab, cash flow tab, month/year in review vs iOS — [WalletGrower Copilot review](https://walletgrower.com/blog/copilot-money-review-2026) (via search snippet)
- Simplifi: projected cash flow 12 months with what-if; recurring bills/subscriptions list — [Quicken](https://www.quicken.com/products/simplifi/)
- Lunch Money: recurring expenses, net worth, calendar cash flow, analytics queries, crypto — [Lunch Money features](https://lunchmoney.app/features)
- Rocket Money: subscription detection + concierge cancellation (Premium), bill negotiation (Premium+), credit score (free), credit report monitoring and net worth (Premium) — [Rocket Money](https://www.rocketmoney.com/learn/personal-finance/how-much-does-rocket-money-cost)
- PocketGuard: debt payoff snowball/avalanche (Plus) — [Penny Hoarder](https://www.thepennyhoarder.com/budgeting/pocketguard-review/)
- Empower: net worth history chart, asset allocation, cash flow chart, retirement planner, fee analyzer — [Rob Berger](https://robberger.com/empower-review/); [SuperMoney](https://www.supermoney.com/reviews/money-management/empower-budgeting-app)

### Inferences
- Table stakes: spending reports, recurring/subscription detection, net worth. Differentiators: forward cash-flow forecasting (Simplifi, Monarch Plus), debt-payoff planners (YNAB, PocketGuard), retirement/investment analysis (Empower, Monarch Plus), subscription cancellation/bill negotiation services (Rocket Money).

### Gaps
- Bill reminders/notifications per app not verified; Goodbudget, Spendee, Wallet report depth not verified (prior knowledge: Wallet has extensive charts, planned payments, goals, debts).

## 6. Sharing: households, partners, shared budgets

### Cited Findings
- YNAB Together: up to 6 people on one subscription, no extra cost — [YNAB llms.txt](https://www.ynab.com/llms.txt); [YNAB subscription sharing](https://www.ynab.com/features/subscription-sharing)
- Monarch: household sharing, both partners' accounts in one view — [Asian Efficiency](https://www.asianefficiency.com/technology/copilot-money-vs-monarch-vs-ynab/); [Monarch reviews](https://www.thepennyhoarder.com/budgeting/monarch-money-review/) (via search snippets)
- Lunch Money: unlimited collaborators — [Lunch Money features](https://lunchmoney.app/features)
- Rocket Money: shared accounts on Premium — [Rocket Money](https://www.rocketmoney.com/learn/personal-finance/how-much-does-rocket-money-cost)
- Goodbudget: device-sharing model (2 devices free, 5 Premium) — [FinCompareLab](https://www.fincomparelab.com/guides/goodbudget-budget-planner-guide/)
- Spendee: shared wallets (Plus or Premium; sources disagree) — [MakerStack](https://makerstack.co/reviews/spendee-review/); [Millennial Money](https://millennialmoney.com/spendee-review)

### Inferences
- Couples/household sharing is now table stakes for premium apps; Copilot is the notable exception lacking clear sharing evidence.

### Gaps
- Copilot, PocketGuard, Simplifi, Wallet sharing not confirmed this session (prior knowledge: Wallet supports shared accounts/groups on Premium; Copilot lacks multi-user households).

## 7. Pricing tiers and paywalls (2026)

### Cited Findings
| App | Free tier | Paid price | Trial | Key paywalled items | Source |
|---|---|---|---|---|---|
| YNAB | No | $14.99/mo or $109/yr | 34 days (one page says one month) | Everything | [Penny Hoarder](https://www.thepennyhoarder.com/budgeting/ynab-review/); [YNAB llms.txt](https://www.ynab.com/llms.txt) |
| Monarch | No | Core $14.99/mo or $99.99/yr; Plus $199.99/yr | 1 week | Plus: forecasting, multi-income/small-business, deep investment analysis | [Monarch pricing](https://www.monarch.com/pricing) |
| Copilot | No | $95/yr (official); third-party report ~$13/mo, some roundups list $109/yr (unconfirmed) | 1 month | Everything | [Copilot llms.txt](https://copilot.money/llms.txt); [Copilot FAQ](https://www.copilot.money/faq) |
| Rocket Money | Yes (mobile, credit score, subscription view) | Premium $7-14/mo pay-what-is-fair; Premium+ $15/mo | 7 days | Budgets, cancellation concierge, net worth, export, web, sharing; Premium+: bill negotiation + Rowan AI | [Rocket Money](https://www.rocketmoney.com/learn/personal-finance/how-much-does-rocket-money-cost) |
| PocketGuard | No permanent free plan | Plus $12.99/mo, $74.99/yr, $149.99 lifetime (conflicting: $7.99/$34.99) | ? | Debt payoff, Pace | [Get Finny](https://getfinny.app/blog/pocketguard-pricing-2026); [Penny Hoarder](https://www.thepennyhoarder.com/budgeting/pocketguard-review/) |
| Goodbudget | Yes (20 envelopes, 1 account, 2 devices, 1 yr history) | $10/mo or $80/yr | - | Bank sync, unlimited envelopes, 5 devices, 7 yrs history | [FinCompareLab](https://www.fincomparelab.com/guides/goodbudget-budget-planner-guide/) |
| Spendee | Yes | Plus $1.99/mo/$14.99/yr; Premium $2.99/mo/$22.99/yr (Millennial Money) vs Premium $5.99/mo/$35.99/yr (MakerStack, App Store) | 7 days | Bank sync (Premium), shared wallets | [Millennial Money](https://millennialmoney.com/spendee-review); [MakerStack](https://makerstack.co/reviews/spendee-review/) |
| Wallet | Yes | Region-dependent; US listings show $5.99, $21.99, lifetime $19.99 or $49.99 | Free trial, no card | Bank sync | [App Store](https://apps.apple.com/us/app/id1032467659); [BudgetBakers](https://budgetbakers.com/en/) |
| Actual Budget | Free, open source, self-hosted | Free (donations); bank-sync provider may charge | - | None | [Actual docs](https://actualbudget.org/docs/) |
| Lunch Money | No | $10/mo, or pay-what-you-want $60-150/yr (min raised $50 to $60 on Mar 15, 2026); price lock | 30 days | All features in one plan | [Lunch Money blog](https://lunchmoney.app/blog/an-update-to-our-annual-plan-minimum-effective-march-15-2026); [Lunch Money](https://lunchmoney.app/) |
| Simplifi | No | ~$5.99/mo billed annually ($71.88/yr); Quicken lists regular $6.99/mo, promos $3.99 | 30-day money-back | Everything | [Quicken blog](https://www.quicken.com/blog/cost-effective-personal-finance-apps-for-retirement-planning/); [Money Crashers](https://www.moneycrashers.com/simplifi-quicken-review/) |
| Empower | Free dashboard | Paid wealth management (0.89%, $100k min) | - | Advisory only | [Penny Hoarder](https://www.thepennyhoarder.com/budgeting/empower-app-review/) |
| Mint | Discontinued 2024-03-23 | - | - | - | [NerdWallet](https://www.nerdwallet.com/article/finance/mint-app-closing-what-it-means-how-to-pick-a-new-budget-service) |

### Inferences
- Premium budgeting has converged at ~$95-110/yr (YNAB, Monarch Core, Copilot). Freemium survives mainly where sync is the paywall (Goodbudget, Spendee, Wallet) or where a services upsell funds it (Rocket Money, Empower). Pay-what-you-want pricing is used by Rocket Money and Lunch Money. PocketGuard dropped its free tier.

### Gaps
- PocketGuard and Spendee prices conflict across sources; Wallet pricing varies by region; Copilot monthly price unconfirmed on official page.

## 8. Platforms and region availability

### Cited Findings
- YNAB: web, iPhone, Android, iPad/tablet, Apple Watch — [YNAB llms.txt](https://www.ynab.com/llms.txt)
- Monarch: web, iOS, Android — [Monarch pricing](https://www.monarch.com/pricing)
- Copilot: iPhone, iPad, Mac, web (web launched Dec 2025); no Android and none announced — [Copilot llms.txt](https://copilot.money/llms.txt); [9to5Mac](https://9to5mac.com/2026/01/01/copilot-money-brings-clarity-to-your-finances-now-on-the-web/)
- Rocket Money: iOS/Android all tiers; web (desktop) Premium only — [Rocket Money](https://www.rocketmoney.com/learn/personal-finance/how-much-does-rocket-money-cost)
- Wallet: web, iOS, Android — [BudgetBakers](https://budgetbakers.com/en/)
- Lunch Money: web-first; free iOS companion app (iOS 15.1+) — [Lunch Money features](https://lunchmoney.app/features); [App Store](https://apps.apple.com/us/app/lunch-money/id6739028463)
- Actual Budget: self-hostable server; bank sync requires actual-server — [Actual bank sync docs](https://actualbudget.org/docs/advanced/bank-sync)
- Goodbudget Premium bank sync covers US banks — [FinCompareLab](https://www.fincomparelab.com/guides/goodbudget-budget-planner-guide/)
- Actual bank sync regions: NA (SimpleFIN), EU (Enable Banking, GoCardless closed to new), NZ (Akahu), BR (Pluggy) — [Actual bank sync docs](https://actualbudget.org/docs/advanced/bank-sync)
- Simplifi integration is US-account focused — [Money Crashers](https://www.moneycrashers.com/simplifi-quicken-review/) (via search snippet)
- Only YNAB among paid apps reviewed "works fully without a connection" (manual-only) per one roundup — 2026 roundup search snippet ([freebudget.org](https://freebudget.org/blog/the-best-budgeting-apps-in-2026-an-honest-comparison/), attribution uncertain)

### Inferences
- Region: Monarch, Copilot, Rocket Money, PocketGuard, Simplifi, Empower are effectively US-centric (some Canada). Global coverage: Wallet, Spendee, Lunch Money (multi-currency), Actual (via regional providers), YNAB (manual + some direct import outside US).
- Local-first/offline is essentially unique to Actual Budget among these (plus manual-entry apps like Goodbudget/Wallet working without sync).

### Gaps
- Unverified (prior knowledge): Actual is local-first with optional sync server, runs in browser, has Electron desktop apps, MIT licensed, no native mobile app (PWA). Monarch/Copilot/PocketGuard country availability (US/Canada) not confirmed. Spendee/Wallet desktop apps: web only confirmed.

## 9. Feature matrix (synthesis)

### Takeaway
Table stakes in 2026: bank sync, auto-categorization/rules, budgets by category, recurring/subscription detection, spending reports, net worth, iOS+Android. Differentiators: methodology (zero-based/envelope, safe-to-spend, flex), multi-currency, forecasting, debt payoff, investments/retirement, services (cancellation, bill negotiation), AI assistant, local-first/open source, pay-what-you-want pricing.

### Cited Findings
Legend: Y = confirmed in sections above; Y* = prior knowledge, NOT verified this session; N = confirmed absent; P = paid tier only; ? = unknown.

| Feature | YNAB | Monarch | Copilot | Rocket Money | PocketGuard | Goodbudget | Spendee | Wallet | Actual | Lunch Money | Simplifi | Empower |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Budget method | Zero-based | Flex or Category | Category + rollover | Category limits (P) | Safe-to-spend | Envelope | Category budgets | Category budgets | Envelope or tracking | Category | Spending Plan | Basic |
| Bank sync | Y | Y (Plaid/MX/Finicity) | Y | Y | Y | P (US) | P | P | Y (BYO provider) | Y | Y | Y |
| File import | Y* (OFX/QFX/CSV) | Y* (CSV) | ? | ? | ? | Y (upload) | Y* | Y (CSV/XLS/OFX) | Y* (OFX/QIF/CSV) | Y (CSV) | ? | ? |
| Manual entry | Y | Y* | Y* | ? | ? | Y | Y* | Y* | Y* | Y | Y* | ? |
| Receipt / SMS parsing | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? |
| Rules / auto-cat | Y* | Y* | Y (AI) | Y* | Y* | ? | Y* | Y* | Y* | Y | Y* | Y* |
| Splits | Y* | Y* | Y* | ? | ? | Y* | ? | ? | Y* | Y | Y* | ? |
| Tags | N* | Y* | Y* | ? | ? | ? | Y* | Y* (labels) | N* | Y | Y* | ? |
| Multi-currency | N* | N* | N* | N* | N* | ? | Y* | Y* | limited* | Y | N* | ? |
| Recurring / subs | Y* | Y* | Y | Y | Y* | ? | ? | Y* (planned payments) | Y* (schedules) | Y | Y | ? |
| Net worth | Y | Y | Y | P | Y* | N* | ? | Y* | Y* | Y | Y* | Y |
| Investments | N* | Y (deep: Plus) | Y | ? | ? | N | N* | Y* | N* | Y (crypto) | Y | Y (strong) |
| Forecast / cash flow | ? | P (Plus) | Y (cash flow) | ? | ? | N* | ? | ? | ? | Y (calendar) | Y (12 mo) | Y |
| Goals | Y (targets) | Y* | Y (iOS) | P | Y* | Y (envelopes) | ? | Y* | Y* | ? | Y* | ? |
| Debt payoff | Y | ? | ? | ? | P (snowball/avalanche) | ? | ? | Y* | ? | ? | N | ? |
| Services (cancel/negotiate) | N | N | N | P / Premium+ | ? | N | N | N | N | N | N | N |
| AI assistant | N | Y (tier disputed) | Y | Premium+ | ? | N | ? | ? | N | N | Y (AI Assist) | ? |
| Household sharing | Y (6 people) | Y | ? | P | ? | Y (devices) | Y (shared wallets) | Y* | Y* (self-host) | Y (unlimited) | ? | ? |
| Web | Y | Y | Y (Dec 2025) | P | Y* | Y* | Y* | Y | Y | Y | Y* | Y |
| iOS | Y | Y | Y | Y | Y | Y* | Y | Y | PWA* | Y | Y* | Y* |
| Android | Y | Y | N | Y | Y* | Y* | Y* | Y | PWA* | ? | Y* | Y* |
| Desktop / local-first | N | N | Mac | N | N | N | N | N | Y* (local-first, OSS) | N | N | N |
| Free tier | N | N | N | Y | N | Y | Y | Y | Y (OSS) | N | N | Y |
| Paid price/yr | $109 | $99.99 / $199.99 | $95 | $84-180 (PWYW) | $74.99 | $80 | ~$15-36 | region | $0 | $60-150 (PWYW) | ~$72 | Free |

### Inferences
- An open niche: a global, multi-currency, manual-friendly app with strong rules, receipt/SMS capture and an optional local-first mode. No US premium app covers multi-currency well; no global app matches US apps on forecasting/automation polish.

### Gaps
- Many matrix cells are Y*/?; verify with each app's help center before relying on them, especially file import, splits, tags, multi-currency and receipt scanning.
