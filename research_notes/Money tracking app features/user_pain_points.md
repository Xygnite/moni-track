# User Pain Points, Requested Features, and Abandonment in Money Tracking Apps

Evidence quality legend used below: **[SURVEY]** = survey/telemetry with stated sample, **[STUDY]** = academic/field study, **[ANECDOTE]** = individual user posts/reviews, **[VENDOR]** = company or competitor marketing content (treat with caution).

Research caveat: Reddit itself could not be fetched directly (mirrors failed or loaded partially), and Monarch's own feature-request board did not surface in search. Reddit sentiment below comes via mirrors, quoted snippets, or secondary write-ups, and is flagged as such.

## 1. Most common complaints about popular apps (YNAB, Monarch, Copilot, Rocket Money, PocketGuard, Goodbudget, Spendee, Wallet, Mint)

### Takeaway
The recurring complaints are (a) unreliable bank sync through aggregators such as Plaid, (b) price increases and subscription fatigue (especially after free Mint vanished), (c) cancellation/billing dark patterns (Rocket Money, PocketGuard), (d) platform lock-in and data loss from shutdowns (Mint, Copilot iOS-only), and (e) a steep learning curve for method-heavy apps (YNAB).

### Cited Findings
**Mint shutdown (2023-2024)**
- Intuit announced Mint's shutdown in Nov 2023; it went dark around March 23-24, 2024, with users pushed to Credit Karma — [Engadget](https://www.engadget.com/intuit-is-closing-down-mint-its-popular-free-budget-tracking-app-054145229.html); [PYMNTS](https://www.pymnts.com/financial-apps/2023/intuit-to-shut-down-mint-invite-users-to-credit-karma/)
- Migration carried accounts, net-worth history and only three years of transactions; users who declined had to request their data via Intuit's privacy page — [Bloomberg](https://www.bloomberg.com/news/articles/2023-11-01/intuit-winds-down-personal-finance-app-mint-shifts-users-to-credit-karma) (via search summary); [Finary](https://finary.com/en/blog/mint-is-shutting-down-what-you-need-to-know/)
- Credit Karma lacked Mint's budgeting features; users on Intuit's own forum called the move a "forced migration" and said they felt "totally misled" [ANECDOTE] — [Intuit community](https://ttlc.intuit.com/community/other-financial-discussions/discussion/what-are-you-moving-to-now-that-mint-is-shutting-down/00/3106588); [Finary](https://finary.com/en/blog/mint-is-shutting-down-what-you-need-to-know/)
- Intuit's CEO said in April 2024 the shutdown had gone "better than expected," despite user frustration — [Bloomberg](https://www.bloomberg.com/news/articles/2024-04-10/intuit-s-shutdown-of-mint-has-gone-better-than-thought-ceo-says)
- Hacker News thread on the shutdown (145 points, 178 comments, Nov 2023) [ANECDOTE]: commenters said Credit Karma "has next to zero feature overlap with Mint" (paxys); "I would 100% pay to keep my Mint account" (piyh); "Mint was my ... first introduction to budgeting apps. It was life changing" (hiddencost); others worried that years of categorized history would be lost and that "things just disappear on the Internet" (nunez) — [HN item 38114512](https://news.ycombinator.com/item?id=38114512)
- Media framed the shutdown as "the peril of relying on free services" — [NBC/CNBC syndication](https://www.nbcmiami.com/news/business/money-report/budgeting-app-mint-is-shutting-down-to-the-disappointment-of-loyal-users-this-is-the-peril-of-relying-on-free-services/3153432/)

**YNAB**
- The Nov 2021 price rise from $83.99 to $98.99/yr (about 18%) came with roughly one month's notice and drew strong backlash. A 2026 source says the price is now $109/yr. These figures come from competitor blogs, so verify them against ynab.com [VENDOR] — [PocketClear price timeline](https://pocketclear.app/blog/ynab-price-increases-history.html); [Unstar](https://unstar.app/blog/ynab-rocket-money-monarch-everydollar-copilot-budget-apps-ranked-2026)
- In r/ynab (2021), the anger was mostly about how the increase was communicated. One commenter called it "clumsy and tone-deaf," and another said it "broke that trust" [ANECDOTE] — [r/ynab thread via mirror](https://lr.in.psf.lt/r/ynab/comments/ql77om/an_outside_product_managers_perspective_on_ynabs)
- Learning curve: a reviewer said zero-based budgeting takes 2-4 weeks to internalize [VENDOR]. A Trustpilot reviewer said it took "a few months to 'get into'" the method [ANECDOTE] — [Unstar](https://unstar.app/blog/ynab-rocket-money-monarch-everydollar-copilot-budget-apps-ranked-2026); [Trustpilot YNAB](https://www.trustpilot.com/review/youneedabudget.com)
- Counterpoint: some r/ynab users defend the price as "perfectly reasonable" [ANECDOTE] — [r/ynab via mirror](https://lr.in.psf.lt/r/ynab/comments/1f3hy2s/my_ynab_hot_take_the_price_is_perfectly_reasonable)

**Monarch**
- One aggregator reports Monarch raised its price to $99.99/yr in 2024, up from $7.99/mo, and later added a "Plus" tier at $199.99/yr, with an 11.2% top-tier increase in May 2026. These are third-party trackers, and sources conflict on whether tiers exist at all — [CostBench](https://costbench.com/changelog/monarch-money-price-increase-2026-05/); [Penny Hoarder](https://www.thepennyhoarder.com/budgeting/monarch-money-review/?p=217358); contradicted by [Rob Berger](https://robberger.com/monarch-money-review/) ("no subscription tiers")
- Connection problems and weak investment tracking are reported as the most common Reddit complaints, via a secondary source and not verified first-hand — [Experian review](https://www.experian.com/blogs/ask-experian/monarch-money-review) / search summary

**Copilot Money**
- Being iOS/Mac-only is called the single biggest complaint in review threads. This claim comes from a secondary blog summarizing Reddit — [Gerald blog](https://joingerald.com/learn/financial-wellness/copilot-money-reviews)
- App Store reviewers report that removing and re-adding an account forced them to "reclassify all the transactions again," and that Amex transactions were missed, which they blamed on Plaid [ANECDOTE] — [App Store listing](https://apps.apple.com/us/app/id1447330651)
- Copilot's own roadmap has a user request to categorize Amazon purchases by product name, which points to coarse merchant-level categorization — [Copilot roadmap](https://roadmap.copilot.money/feature-requests/p/set-category-rules-based-on-amount)
- Users have to "train" the app's categorization during setup — [College Investor](https://thecollegeinvestor.com/41976/copilot-review/)

**Rocket Money**
- It scores high in the app stores (4.5-4.6) but lower on Trustpilot and BBB because of surprise charges and privacy complaints. A 2026 roundup cites 259 BBB complaints in three years, many about cancellation [VENDOR/aggregated] — [Inquirer roundup](https://usa.inquirer.net/166883/rocket-money-reviews-and-ratings)
- Trustpilot reviews from 2025 describe charges continuing after cancellation, one failed bank link stopping all accounts from updating, and support that is email-only with 5-14 day waits [ANECDOTE] — [Trustpilot Rocket Money](https://www.trustpilot.com/review/rocketmoney.com?page=5)
- HN commenters distrust its ownership. One called it "owned by an even shadier company than Intuit" [ANECDOTE] — [HN 38114512](https://news.ycombinator.com/item?id=38114512)

**PocketGuard, Goodbudget, Wallet, Spendee**
- PocketGuard has documented sync problems with several banks (RBC, TD, Amex, HSBC, Marcus, among others). Its free tier allows only a few accounts, and one Trustpilot reviewer warned to "just wait until you try to unsubscribe" — [MoneyCrashers](https://www.moneycrashers.com/pocketguard-review/); [Trustpilot PocketGuard](https://ca.trustpilot.com/review/pocketguard.com)
- Goodbudget has no bank sync at all. Some users like the privacy, while others find manual entry tedious. Its ratings are split: 4.6 on the App Store vs 3.3 on Google Play — [NerdWallet](https://www.nerdwallet.com/article/finance/best-budget-apps) / search summary
- A Wallet (BudgetBakers) lifetime subscriber says the app "consistently failed to sync data between my iOS device and the web app" [ANECDOTE] — [App Store](https://apps.apple.com/app/949414211) (via search summary)
- I found no substantive complaint data for Spendee. That reflects thin coverage, not evidence of a clean record.

### Inferences
- Unreliable bank sync is the complaint shared across every aggregator-based app (Monarch, Copilot, Rocket Money, PocketGuard). It is an industry-wide dependency on Plaid/MX, not one vendor's bug.
- The Mint shutdown made "will this app exist next year, and can I take my data with me?" a live concern. Export and portability now work as trust signals.
- Price complaints are as much about trust and communication (YNAB 2021) as about the dollar amount.
- Making cancellation hard is the fastest way to earn a 1-star reputation, even when the app store rating stays high.

### Gaps
- I couldn't scrape primary Reddit threads from r/MonarchMoney, r/personalfinance, r/budget or r/povertyfinance. Their mirrors failed to load.
- I found no systematic app-store review analysis that quantifies complaint categories across these apps.
- Spendee-specific complaints were not found.

## 2. Why people stop tracking expenses; retention/abandonment data

### Takeaway
People usually quit because upkeep turns into a chore: uncategorized transactions pile up, the work feels like homework or a guilt trip, and irregular income breaks rigid budgets. Retention data is scarce and mostly vendor-reported, but suggests roughly half or fewer of paying users last a year.

### Cited Findings
- **[SURVEY]** The CFPB found consumers see budgeting and tracking as "overwhelming or too much of a hassle." Even people with a budget rarely compare spending against it, yet more than 90% said they wanted a tool giving real-time spending feedback (Feb 2017, qualitative, sample size not stated) — [CFPB Consumer Insights on Managing Spending](https://consumerfinance.gov/data-research/research-reports/consumer-insights-managing-spending)
- **[SURVEY]** PYMNTS (n=2,040 US adults, May 2025) found more than 1 in 5 use their bank's budgeting tool, about 1 in 5 use spreadsheets, and 13% use expense-tracking software. Among paycheck-to-paycheck consumers struggling with bills, more than half of "advanced budgeters" felt comfortable with their finances. The report is internally inconsistent: one passage says 37% use advanced budgeting tools and another says fewer than 1 in 10 — [PYMNTS](https://www.pymnts.com/?p=2748210)
- **[SURVEY]** In a 2020 Intuit survey (1,500+ respondents), more than 60% didn't know how much they spent the previous month — [CNBC Select](https://www.cnbc.com/select/why-budgets-dont-work-for-people/)
- CNBC Select notes that income or spending that varies month to month makes sticking to a budget especially hard, and cites Pew's finding that 34% of families reported income volatility — [CNBC Select](https://www.cnbc.com/select/why-budgets-dont-work-for-people/)
- **[SURVEY/VENDOR]** One budgeting app's own cancellation survey names two main reasons people leave: they "have given up on budgeting," or "a competitor is doing something better" — [The Budgeting App substack](https://thebudgetingapp.substack.com/p/the-quarterly-q1-2025) (via search snippet; full post not retrievable)
- **[VENDOR TELEMETRY]** Alkami reports 44% of users were still paying for their budgeting app 12 months after subscribing. Alchemer's 2022 benchmarks put finance-app retention at 73% at 30 days, 65% at 90 days and 48% at one year. Airship (via eMarketer) reports 17.6% retention at 30 days for finance apps, the highest of any industry. These figures use different definitions and are not comparable — [Alkami](https://www.alkami.com/resources/data-bites/charts/alkami-telemetry-data-personal-finance-app-growth-retention/) (page returned 403; figure from search snippet); [Alchemer](https://alchemer.com/?p=20420); [eMarketer](https://www.emarketer.com/content/finance-apps-keep-users-engaged-longer-than-any-other-industry)
- **[SURVEY]** A Google/MTM whitepaper finds only 23% of regular financial-services app users reach a "vital" (habitual) engagement state — [Google fintech whitepaper](https://services.google.com/fh/files/misc/fintech_apps_whitepaper_final.pdf) (via search summary)
- **[ANECDOTE]** A Product Hunt poster who quit four budgeting apps in three years said each was "strong for two weeks, then a pile of uncategorised transactions I never wanted to open again." He also said his spreadsheets were "abandoned by week three," and one app's notifications felt like "a parent was scolding me" — [Product Hunt thread 1](https://www.producthunt.com/p/spendalyst/why-did-you-quit-your-last-budgeting-app); [Product Hunt thread 2](https://www.producthunt.com/p/general/what-s-the-money-app-you-rage-quit-and-what-finally-did-it). Note: these threads were started by a competing app's founder and had no replies.
- **[STUDY]** Users of an Icelandic aggregation app logged in less when their balances were low or negative and when they began overdrawing. People avoid looking at bad financial news (the "ostrich effect") — [Olafsson & Pagel, NBER w23945](https://www.nber.org/papers/w23945)

### Inferences
- The two-week cliff appears in both the anecdotes and the telemetry. The danger zone is the first month, once novelty fades and the categorization backlog grows.
- The ostrich effect means users stop opening the app exactly when it would help them most, during financial stress. Guilt-inducing UI makes this worse.
- Any design that lets "unreviewed" items pile up (an inbox with a growing count) risks becoming the reason the user stops opening the app.

### Gaps
- I found no peer-reviewed longitudinal study of budgeting-app abandonment rates. Retention figures come from vendors.
- I found no survey quantifying specific churn reasons (price vs. effort vs. sync vs. guilt) across a representative sample.

## 3. Most-requested features

### Takeaway
I could not find a ranked list from a primary feedback board for the target apps. The evidence that did turn up points to: rollover/flexible budgets, better categorization rules (amount-based, item-level such as Amazon), saved/custom reports, budget-vs-actual views, cross-platform availability (Android/web), reliable sync, easy data export/import, shared household budgets, and less authentication friction.

### Cited Findings
- On Simplifi's public feature board (a Quicken product used here as a proxy), the top-voted requests are rollover of unused spending-plan money (291 votes, completed), contributing to savings goals from investment accounts (227, completed), saved reports (118), avoiding MFA on every login (96), and a budgeted-vs-actual report (65) — [Simplifi community](https://community.simplifimoney.com/discussions/tagged/Feature-Request/p10) (via search summary)
- Copilot's roadmap includes user requests for category rules based on amount and for categorizing Amazon purchases by product name — [Copilot roadmap](https://roadmap.copilot.money/feature-requests/p/set-category-rules-based-on-amount)
- Android/web support is the top complaint for iOS-only Copilot — [Gerald blog](https://joingerald.com/learn/financial-wellness/copilot-money-reviews)
- HN users want OAuth/standard bank APIs in place of credential sharing: "Plenty of banks now support OAuth and only provide limited read-only access" (paxys) [ANECDOTE] — [HN 38114512](https://news.ycombinator.com/item?id=38114512)
- Mint import tools were a key migration feature that Monarch marketed — [Monarch blog](https://www.monarch.com/blog/mint-shutting-down)
- Shared wallets for couples and roommates are cited as Spendee's differentiator — search summary of [NerdWallet](https://www.nerdwallet.com/article/finance/best-budget-apps) roundup
- More than 90% of consumers interviewed by the CFPB wanted real-time spending feedback ("how much is left") at the point of purchase — [CFPB](https://consumerfinance.gov/data-research/research-reports/consumer-insights-managing-spending)

### Inferences
- "How much can I still spend right now" (safe-to-spend) is a core desire, which explains PocketGuard's "one number" pitch and the CFPB result.
- Rollover and flexible budgets serve users with irregular spending or income, the group most likely to quit rigid budgets (see Q2).

### Gaps
- Monarch's and YNAB's own feature-request boards were not retrieved, so their top-voted items are unknown.
- I have no quantified feature-request data from r/personalfinance, r/budget or r/povertyfinance.

## 4. What users love and why they stick

### Takeaway
Users stay for a fast, trustworthy overview across all accounts (Mint's core value), for a method that changes behavior (YNAB loyalists), for polished UI and good auto-categorization (Copilot), and for data ownership and durability (local or self-hosted tools).

### Cited Findings
- HN commenters valued Mint as a quick quarterly check-in across all their accounts. One called Monarch "the only personal finance tool I've seen that gets web really, really right" (joshuawright11) [ANECDOTE] — [HN 38114512](https://news.ycombinator.com/item?id=38114512)
- One long-time YNAB reviewer says no one has produced a comparable alternative for zero-based budgeting — [AOL/Business Insider](https://www.aol.com/finance/ve-using-ynab-more-decade-080100591.html)
- Copilot is described as "a genuinely well-built app that earns its fans" — [Gerald blog](https://joingerald.com/learn/financial-wellness/copilot-money-reviews); see also [Money with Katie review](https://moneywithkatie.com/copilot-review-a-budgeting-app-that-finally-gets-it-right/)
- "owning my own data and not having to worry about being forced to another service is nice" (ixwt, HN); "I don't want to be dependent on TheCloud" (ryandrake, HN) [ANECDOTE] — [HN 38114512](https://news.ycombinator.com/item?id=38114512)
- **[VENDOR, small sample]** The Budgeting App reports that customizing categories and linking transactions correlate with paid retention — [The Budgeting App Q2 2025](https://thebudgetingapp.substack.com/p/the-quarterly-q2-2025) (via search summary)

### Inferences
- Users stick with an app once they have personalized it (custom categories, trained rules), so getting a user to their first customization quickly may matter for retention. The vendor data is weak, so this needs testing.
- Durability of history, meaning years of categorized data, is itself a reason to stay, and also the biggest fear when an app shuts down.

### Gaps
- I found no survey ranking the reasons people stay with an app.
- Evidence on shared household views as a retention driver was thin (only feature mentions, no data).

## 5. Manual entry vs. automatic sync; privacy, data ownership, local-first demand

### Takeaway
Opinion is split. Most mainstream users see automatic sync as a requirement, while a vocal minority (YNAB purists, privacy-focused users) prefers manual entry for awareness and privacy. Many users are uncomfortable sharing bank credentials, and a growing number of local-first, no-bank-link apps are appearing.

### Cited Findings
- **[SURVEY]** In a PYMNTS/MX study (2021, ~2,368 US consumers), 24% were "slightly" or "not at all" comfortable sharing bank credentials with third parties. Among consumers with connected apps, 42% worried about fraud risk, and 82% had at least one third-party financial app that can connect to a bank account. This is the most recent such study found and is still cited in 2024 — [PYMNTS](https://www.pymnts.com/news/banking/2021/24-percent-consumers-uncomfortable-sharing-bank-account-credentials-third-party-apps/)
- **[SURVEY, small, vendor]** In one budgeting app's in-app poll on linking a bank for auto-tracking, 25.7% were very interested, 16.0% interested, 21.2% unsure and 15.0% not really interested. The company suspected privacy concerns drove the "unsure" answers — [The Budgeting App substack](https://thebudgetingapp.substack.com/p/the-quarterly-q1-2025) (via search snippet)
- HN commenters saw manual CSV entry as impractical and auto-sync as essential, but disliked handing credentials to third parties [ANECDOTE] — [HN 38114512](https://news.ycombinator.com/item?id=38114512)
- r/ynab (May 2025): a user fully manual since about 2011 says manual entry "makes me feel each and every one of my transactions." Another keeps manual entry but uses import as a cross-check [ANECDOTE] — [r/ynab via mirror](https://reddit.birdcat.cafe/r/ynab/comments/1kfcdpm/is_manually_inputting_sometimes_better_than)
- YNAB officially argues for active entry because Direct Import runs on "bank time," which lags, so users "still need to enter on My Time" [VENDOR] — [YNAB blog](https://www.ynab.com/blog/benefits-of-active-entry)
- Several new local-first or no-bank-link apps market privacy as their main feature: Actual Budget (open source, self-hostable, E2E encryption), Zero, Fungible, Totem, Plika [VENDOR] — [OpenApps](https://openapps.pro/alternatives/mint); [Product Hunt Zero](https://www.producthunt.com/products/zero-budget-with-zero); [Product Hunt Fungible](https://www.producthunt.com/p/fungible/fungible-for-desktop)
- HN askers specifically wanted a self-hosted Mint alternative — [Ask HN, Dec 2023](https://news.ycombinator.com/item?id=38700766)
- Goodbudget's lack of bank sync divides users: some like it for privacy, others find it tedious — search summary of [NerdWallet](https://www.nerdwallet.com/article/finance/best-budget-apps)

### Inferences
- A hybrid approach is the obvious middle ground: optional sync, fast manual or quick-confirm entry, and import with deduplication (YNAB matches manual and imported items by account, amount and a 10-day window, per the r/ynab thread).
- Local-first is a real but niche market, made up of technical users and people burned by the Mint shutdown. For the mainstream, the bigger privacy issue is credential sharing, which OAuth-based open banking reduces.
- Without bank sync, an app depends on how fast entry is. Without fast entry, the effort leads to churn (Q2).

### Gaps
- I found no 2023-2026 representative survey on demand for offline or local-first finance apps.
- I found no data on what share of users of a sync-based app actually turn sync off or use manual-only.

## 6. Behavioral-finance and habit-formation insights relevant to design

### Takeaway
Field evidence shows that paying attention to spending through an app cuts discretionary spending in the short term, but the effect fades. Avoidance (the ostrich effect) is the main threat to engagement. Nudges help on average but can backfire for financially fragile users. No rigorous evidence specific to streaks in finance apps was found.

### Cited Findings
- **[STUDY]** After adopting a financial-tracking app (Personal Capital data), users cut spending by 15.7% and discretionary spending such as dining by 19.2%. The window was only four months, and selection bias is possible — [Levi & Benartzi, "Mind the App" (SHoF 2020 conference paper)](https://hhs.se/globalassets/swedish-house-of-finance/conference/annual-conference-2020/ma1.pdf); [Columbia Business School summary](https://business.columbia.edu/insights/chazen-global-insights/how-finance-apps-can-boost-savings)
- **[STUDY]** Users logged in more often during retail peak hours, so timely information reached them near the point of purchase — [Levi & Benartzi](https://hhs.se/globalassets/swedish-house-of-finance/conference/annual-conference-2020/ma1.pdf)
- **[STUDY]** After experimental content was removed, spending crept back up and converged with control groups within about eight months, so the effects need continuous reinforcement — [Levi, JFQA 2025, "Personal Financial Information Presentation and Consumer Spending"](https://jfqa.org/2025/10/27/personal-financial-information-presentation-and-consumer-spending/)
- **[STUDY]** Ostrich effect: attention to accounts drops when balances are low or overdrawn. Inattention is selective, and people may even pay to avoid bad information — [Olafsson & Pagel, NBER w23945](https://www.nber.org/papers/w23945); [VoxEU summary](https://cepr.org/article/selective-attention-personal-finances)
- **[STUDY]** In a Brazilian randomized trial, credit-card payment reminders cut late fees by 14% but raised overdraft fees by 9%. Users with a history of overdrafts saw total fees rise 5%, while everyone else saved 15%. Conclusion: "one size may not fit all" — [Medina, Review of Financial Studies 2021](https://ideas.repec.org/a/oup/rfinst/v34y2021i5p2580-2607..html)
- **[ANECDOTE]** Notifications that feel scolding drive users away ("a parent was scolding me") — [Product Hunt](https://www.producthunt.com/p/general/what-s-the-money-app-you-rage-quit-and-what-finally-did-it)
- **[SURVEY]** Real-time "remaining budget" feedback at the point of purchase was the CFPB's tested intervention, and more than 90% of participants were interested — [CFPB](https://consumerfinance.gov/data-research/research-reports/consumer-insights-managing-spending)

### Inferences
- Design for the ostrich effect: neutral, non-judgmental framing when money is tight; small, low-effort check-ins in place of a backlog; and a reason to open the app that isn't a scolding.
- Because effects fade, the habit loop matters more than the first-week experience. Quick daily or near-purchase touchpoints (widgets, quick-add, a safe-to-spend number) fit the evidence better than heavy monthly reviews.
- Nudges should be personalized and opt-in. Generic reminders can hurt fragile users (Medina).

### Gaps
- I found no peer-reviewed evidence on streaks or gamification specifically in budgeting apps. Claims that streaks improve retention there are unverified.
- I couldn't verify the 2016 Journal of Consumer Psychology "pain of paying" study cited in blog posts for manual entry.
