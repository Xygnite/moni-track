import Link from 'next/link';
import { formatMoney } from '@/lib/money';
import type { TxnRow } from '@/lib/finance';

const day = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });

/** Rows grouped under their date. In a single-account view a transfer shows its own side. */
export default function TxnList({ rows, currency }: { rows: TxnRow[]; currency: string }) {
  const days = [...new Set(rows.map((r) => r.date))];
  return (
    <div>
      {days.map((d) => (
        <div key={d} className="txn-day">
          <h3 className="txn-date">{day(d)}</h3>
          {rows.filter((r) => r.date === d).map((r) => {
            const title = r.is_transfer
              ? r.amount < 0 ? `${r.account_name} → ${r.other_account_name}` : `${r.other_account_name} → ${r.account_name}`
              : `${r.category_name}`;
            return (
              <Link key={r.id} href={`/transactions/${r.id}`} className="entry">
                <span className="txn-icon" aria-hidden="true">{r.is_transfer ? '🔁' : r.icon || '•'}</span>
                <span className="entry-name grow">
                  {title}
                  <span className="muted small txn-sub">{[r.note, r.is_transfer ? 'Transfer' : r.account_name].filter(Boolean).join(' · ')}</span>
                </span>
                <span className={`num txn-amount ${r.is_transfer ? 'muted' : r.amount > 0 ? 'in' : ''}`}>
                  {formatMoney(r.is_transfer ? Math.abs(r.amount) : r.amount, currency, { sign: !r.is_transfer })}
                </span>
              </Link>
            );
          })}
        </div>
      ))}
    </div>
  );
}
