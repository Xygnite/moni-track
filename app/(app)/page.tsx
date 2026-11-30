import Link from 'next/link';
import Mascot from '@/components/Mascot';
import MonthNav from '@/components/MonthNav';
import SpendRing from '@/components/SpendRing';
import TxnList from '@/components/TxnList';
import { requireUser, userTimeZone } from '@/lib/session';
import { ACCOUNT_KINDS, listAccounts, listTxns, monthSummary } from '@/lib/finance';
import { pickMonth } from '@/lib/dates';
import { formatMoney } from '@/lib/money';
import { mascotMood, MOOD_MESSAGES } from '@/lib/mood';

const COLORS = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)'];

export default async function HomePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const me = await requireUser();
  const month = pickMonth((await searchParams).month, await userTimeZone());
  const [s, accounts, recent] = await Promise.all([monthSummary(me.id, month), listAccounts(me.id), listTxns(me.id, { month, limit: 5 })]);
  const money = (n: number, sign = false) => formatMoney(n, me.currency, { sign });
  const hasBudget = s.budget > 0;
  const left = s.budget - s.budgetSpent;
  const mood = mascotMood(hasBudget ? s.budgetSpent : s.spent, s.budget);
  const budgeted = s.categories.filter((c) => c.kind === 'expense' && c.budget && !c.archived);
  const unbudgeted = s.categories.filter((c) => c.kind === 'expense' && !(c.budget && !c.archived) && c.total < 0).sort((a, b) => a.total - b.total);
  const open = accounts.filter((a) => !a.archived);

  return (
    <>
      <MonthNav month={month} path="/" />
      <div className="split">
        <div className="col pinned">
          <section className="panel" aria-label="This month">
            <div className="nomi">
              <Mascot mood={mood} size={104} />
              <p className="bubble">{MOOD_MESSAGES[mood]}</p>
            </div>
            <div className="day-figures">
              {hasBudget ? (
                <SpendRing spent={s.budgetSpent} budget={s.budget} figure={money(Math.abs(left))} label={left >= 0 ? 'left this month' : 'over plan'} />
              ) : (
                <SpendRing spent={0} budget={0} figure={money(s.spent)} label="spent" />
              )}
              <dl className="facts">
                <div><dt>In</dt><dd className="in">{money(s.income)}</dd></div>
                <div><dt>Out</dt><dd>{money(s.spent)}</dd></div>
                <div><dt>Net</dt><dd>{money(s.income - s.spent, true)}</dd></div>
              </dl>
            </div>
            {!hasBudget && <p className="muted small hint"><Link href="/budgets">Set a monthly budget</Link> to see what&apos;s left.</p>}
          </section>

          <section className="panel" aria-labelledby="accounts-h">
            <div className="section-head">
              <h2 id="accounts-h">Accounts</h2>
              <span className="sum">{money(open.reduce((t, a) => t + a.balance, 0))}</span>
            </div>
            {open.map((a) => (
              <div key={a.id} className="entry">
                <span className="entry-name">{a.name} <span className="muted small">{ACCOUNT_KINDS[a.kind]}</span></span>
                <span className={`num ${a.balance < 0 ? 'neg' : ''}`}>{money(a.balance)}</span>
              </div>
            ))}
            <Link href="/accounts" className="add-link">Manage accounts</Link>
          </section>
        </div>

        <div className="col">
          <section className="panel" aria-labelledby="spend-h">
            <h2 id="spend-h">Spending</h2>
            {budgeted.map((c, i) => {
              const spent = 0 - c.total;
              return (
                <div key={c.id} className="bar">
                  <div className="bar-head">
                    <span>{c.icon} {c.name}</span>
                    <span className={spent > c.budget! ? 'over' : ''}>{money(spent)} / {money(c.budget!)}</span>
                  </div>
                  <div className="track" role="progressbar" aria-label={c.name} aria-valuenow={spent} aria-valuemin={0} aria-valuemax={c.budget!}>
                    <div className="fill" style={{ width: `${Math.min(100, Math.max(0, (spent / c.budget!) * 100))}%`, background: spent > c.budget! ? 'var(--danger)' : COLORS[i % 4] }} />
                  </div>
                </div>
              );
            })}
            {unbudgeted.length > 0 && (
              <div className={budgeted.length ? 'unbudgeted' : ''}>
                {unbudgeted.map((c) => (
                  <div key={c.id} className="entry">
                    <span className="entry-name">{c.icon} {c.name}</span>
                    <span className="num">{money(0 - c.total)}</span>
                  </div>
                ))}
              </div>
            )}
            {budgeted.length === 0 && unbudgeted.length === 0 && <p className="muted">No spending yet this month.</p>}
          </section>

          <section className="panel" aria-labelledby="recent-h">
            <h2 id="recent-h">Latest</h2>
            {recent.length > 0 ? <TxnList rows={recent} currency={me.currency} /> : <p className="muted">Nothing logged this month.</p>}
            <Link href={`/transactions?month=${month}`} className="add-link">See all activity</Link>
          </section>
        </div>
      </div>
    </>
  );
}
