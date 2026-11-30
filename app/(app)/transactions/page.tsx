import Link from 'next/link';
import MonthNav from '@/components/MonthNav';
import TxnList from '@/components/TxnList';
import { requireUser, userTimeZone } from '@/lib/session';
import { listAccounts, listCategories, listTxns } from '@/lib/finance';
import { pickMonth } from '@/lib/dates';
import { formatMoney } from '@/lib/money';

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? '';

export default async function TransactionsPage({ searchParams }: { searchParams: SP }) {
  const me = await requireUser();
  const sp = await searchParams;
  const month = pickMonth(sp.month, await userTimeZone());
  const accountId = Number(one(sp.accountId)) || null;
  const categoryId = Number(one(sp.categoryId)) || null;
  const q = one(sp.q).trim().slice(0, 100);
  const [rows, accounts, categories] = await Promise.all([
    listTxns(me.id, { month, accountId, categoryId, q }), listAccounts(me.id), listCategories(me.id),
  ]);
  const filters = new URLSearchParams(Object.entries({ accountId: accountId ?? '', categoryId: categoryId ?? '', q }).filter(([, v]) => v).map(([k, v]) => [k, String(v)]));
  const net = rows.filter((r) => !r.is_transfer || accountId).reduce((s, r) => s + r.amount, 0);
  return (
    <>
      <MonthNav month={month} path="/transactions" query={filters.size ? `&${filters}` : ''} />
      <div className="split">
        <form className="panel stack pinned" role="search" aria-label="Filter activity">
          <input type="hidden" name="month" value={month} />
          <label className="field">
            Search notes and categories
            <input name="q" type="search" defaultValue={q} />
          </label>
          <div className="grid2">
            <label className="field">
              Account
              <select name="accountId" defaultValue={accountId ?? ''}>
                <option value="">All</option>
                {accounts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
              </select>
            </label>
            <label className="field">
              Category
              <select name="categoryId" defaultValue={categoryId ?? ''}>
                <option value="">All</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
              </select>
            </label>
          </div>
          <div className="row">
            <button type="submit" className="btn btn-quiet">Filter</button>
            {filters.size > 0 && <Link href={`/transactions?month=${month}`} className="add-link">Clear</Link>}
          </div>
        </form>
        <section className="panel" aria-labelledby="activity-h">
          <div className="section-head">
            <h2 id="activity-h">Activity</h2>
            {rows.length > 0 && <span className="sum">{rows.length} · net {formatMoney(net, me.currency, { sign: true })}</span>}
          </div>
          {rows.length > 0 ? <TxnList rows={rows} currency={me.currency} /> : <p className="muted">Nothing here for this month.</p>}
          <Link href="/add" className="add-link">Add a transaction</Link>
        </section>
      </div>
    </>
  );
}
