import Link from 'next/link';
import ActionForm from '@/components/ActionForm';
import { requireUser } from '@/lib/session';
import { ACCOUNT_KINDS, listAccounts, type Account } from '@/lib/finance';
import { formatMoney, toInput } from '@/lib/money';
import { saveAccountAction } from './actions';

function AccountFields({ a, currency }: { a?: Account; currency: string }) {
  const opening = a?.opening_balance ? `${a.opening_balance < 0 ? '-' : ''}${toInput(a.opening_balance, currency)}` : '';
  return (
    <>
      <div className="grid2">
        <label className="field">
          Name
          <input name="name" defaultValue={a?.name} maxLength={40} required />
        </label>
        <label className="field">
          Type
          <select name="kind" defaultValue={a?.kind ?? 'bank'}>
            {Object.entries(ACCOUNT_KINDS).map(([k, label]) => <option key={k} value={k}>{label}</option>)}
          </select>
        </label>
      </div>
      <label className="field">
        Starting balance
        <input name="opening" inputMode="decimal" autoComplete="off" placeholder="0" defaultValue={opening} />
        <span className="muted small">What was in it before you started tracking. Use a minus for money owed on a card.</span>
      </label>
    </>
  );
}

export default async function AccountsPage() {
  const me = await requireUser();
  const accounts = await listAccounts(me.id);
  return (
    <>
      <div className="screen-head"><h1>Accounts</h1></div>
      <div className="split wide-first">
        <section className="panel" aria-labelledby="accounts-h">
          <div className="section-head">
            <h2 id="accounts-h">Your accounts</h2>
            <span className="sum">{formatMoney(accounts.filter((a) => !a.archived).reduce((t, a) => t + a.balance, 0), me.currency)}</span>
          </div>
          {accounts.map((a) => (
            <details key={a.id} className="cat">
              <summary className="entry">
                <span className="entry-name">
                  {a.name} <span className="muted small">{ACCOUNT_KINDS[a.kind]}</span> {a.archived && <span className="tag tag-off">archived</span>}
                </span>
                <span className={`num ${a.balance < 0 ? 'neg' : ''}`}>{formatMoney(a.balance, me.currency)}</span>
              </summary>
              <ActionForm action={saveAccountAction} submit="Save" quiet>
                <input type="hidden" name="id" value={a.id} />
                <AccountFields a={a} currency={me.currency} />
                <label className="check">
                  <input type="checkbox" name="archived" defaultChecked={a.archived} /> Archived (closed, kept for history)
                </label>
                <Link href={`/transactions?accountId=${a.id}`} className="add-link">See its activity</Link>
              </ActionForm>
            </details>
          ))}
          {accounts.length === 0 && <p className="muted">No accounts yet.</p>}
        </section>
        <section className="panel pinned" aria-labelledby="new-account-h">
          <h2 id="new-account-h">New account</h2>
          <ActionForm action={saveAccountAction} submit="Add account">
            <AccountFields currency={me.currency} />
          </ActionForm>
        </section>
      </div>
    </>
  );
}
