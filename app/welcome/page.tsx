import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/session';
import { CURRENCIES } from '@/lib/money';
import { ACCOUNT_KINDS } from '@/lib/finance';
import Mascot from '@/components/Mascot';
import ActionForm from '@/components/ActionForm';
import { setupAction } from './actions';

export default async function WelcomePage() {
  const me = await requireUser();
  if (me.set_up) redirect('/');
  return (
    <main className="page narrow">
      <div className="login-head">
        <Mascot mood="happy" size={120} />
        <h1>Hi {me.username}, let&apos;s set you up</h1>
        <p className="muted">Two quick things and Moni is ready. You can add more accounts later.</p>
      </div>
      <div className="panel">
        <ActionForm action={setupAction} submit="Start tracking">
          <label className="field">
            Currency
            <select name="currency" defaultValue="USD" required>
              {CURRENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <span className="muted small">Everything is kept in this currency. It can&apos;t be changed later.</span>
          </label>
          <div className="grid2">
            <label className="field">
              First account
              <input name="name" defaultValue="Wallet" maxLength={40} required />
            </label>
            <label className="field">
              Type
              <select name="kind" defaultValue="cash">
                {Object.entries(ACCOUNT_KINDS).map(([k, label]) => <option key={k} value={k}>{label}</option>)}
              </select>
            </label>
          </div>
          <label className="field">
            Money in it now
            <input name="opening" inputMode="decimal" placeholder="0" autoComplete="off" />
          </label>
        </ActionForm>
      </div>
    </main>
  );
}
