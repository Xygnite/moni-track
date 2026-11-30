import Link from 'next/link';
import ActionForm from '@/components/ActionForm';
import ThemePicker from '@/components/ThemePicker';
import { requireUser } from '@/lib/session';
import { changePasswordAction, logoutAction, restoreAction } from './actions';

export default async function SettingsPage() {
  const me = await requireUser();
  return (
    <>
      <div className="screen-head"><h1>More</h1></div>
      <div className="settings">
        <section className="panel span-all" aria-labelledby="theme-h">
          <h2 id="theme-h">Theme</h2>
          <ThemePicker current={me.theme} />
        </section>
        <div className="col">
          <nav className="panel" aria-label="More pages">
            <Link href="/accounts" className="entry">Accounts <span aria-hidden="true">›</span></Link>
            <Link href="/budgets" className="entry">Budgets and categories <span aria-hidden="true">›</span></Link>
            {me.role === 'admin' && <Link href="/admin" className="entry">Admin <span aria-hidden="true">›</span></Link>}
          </nav>
          <section className="panel stack" aria-labelledby="export-h">
            <h2 id="export-h">Your data</h2>
            <p className="muted">Everything is yours to take. Amounts are in {me.currency}.</p>
            <div className="row wrap">
              <a href="/api/export?format=csv" className="btn btn-quiet" download>Download CSV</a>
              <a href="/api/export?format=json" className="btn btn-quiet" download>Download backup</a>
            </div>
            <details className="disclosure">
              <summary>Restore a backup</summary>
              <ActionForm action={restoreAction} submit="Replace everything with this backup" quiet
                confirm="This deletes all your accounts, categories and transactions here and puts the backup's in their place. Continue?">
                <label className="field">
                  Backup file (.json)
                  <input name="file" type="file" accept=".json,application/json" required />
                </label>
              </ActionForm>
            </details>
          </section>
        </div>
        <div className="col">
          <section className="panel" aria-labelledby="password-h">
            <h2 id="password-h">Change password</h2>
            <ActionForm action={changePasswordAction} submit="Change password" quiet>
              <input type="hidden" name="username" value={me.username} autoComplete="username" />
              <label className="field">
                Current password
                <input name="current" type="password" autoComplete="current-password" required />
              </label>
              <label className="field">
                New password
                <input name="next" type="password" autoComplete="new-password" required />
              </label>
              <label className="field">
                New password again
                <input name="confirm" type="password" autoComplete="new-password" required />
              </label>
            </ActionForm>
          </section>
          <form action={logoutAction} className="panel row between wrap">
            <span className="muted">Logged in as {me.username}</span>
            <button type="submit" className="btn btn-quiet">Log out</button>
          </form>
        </div>
      </div>
    </>
  );
}
