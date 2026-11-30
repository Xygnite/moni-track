import Link from 'next/link';
import ReceiptScan from '@/components/ReceiptScan';
import { requireUser, userTimeZone } from '@/lib/session';
import { lastAccountId, listAccounts, listCategories } from '@/lib/finance';
import { getAiConfigs } from '@/lib/ai-settings';
import { todayIn } from '@/lib/dates';

export default async function AddPage() {
  const me = await requireUser();
  const [accounts, categories, lastAccount, tz, ai] = await Promise.all([
    listAccounts(me.id), listCategories(me.id, { byRecent: true }), lastAccountId(me.id), userTimeZone(), getAiConfigs(),
  ]);
  const open = accounts.filter((a) => !a.archived);
  if (open.length === 0) {
    return (
      <div className="narrow panel stack">
        <h1>Add an account first</h1>
        <p className="muted">Money has to come from somewhere. Add a wallet, bank or card.</p>
        <Link href="/accounts" className="btn btn-primary">Add an account</Link>
      </div>
    );
  }
  const accountId = open.some((a) => a.id === lastAccount) ? lastAccount : open[0].id;
  return (
    <div className="narrow">
      <div className="screen-head"><h1>Add</h1></div>
      <ReceiptScan
        draft={{ kind: 'expense', amount: '', date: todayIn(tz), note: '', accountId, categoryId: null, toAccountId: null }}
        accounts={accounts}
        categories={categories}
        aiReady={ai.length > 0}
        isAdmin={me.role === 'admin'}
      />
    </div>
  );
}
