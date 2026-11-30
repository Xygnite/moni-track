import Link from 'next/link';
import { notFound } from 'next/navigation';
import TxnForm from '@/components/TxnForm';
import { requireUser } from '@/lib/session';
import { getTxn, listAccounts, listCategories } from '@/lib/finance';
import { toInput } from '@/lib/money';
import { deleteTxnAction } from '../actions';

export default async function EditTxnPage({ params }: { params: Promise<{ id: string }> }) {
  const me = await requireUser();
  const id = Number((await params).id);
  const txn = Number.isSafeInteger(id) && id > 0 ? await getTxn(me.id, id) : null;
  if (!txn) notFound();
  const [accounts, categories] = await Promise.all([listAccounts(me.id), listCategories(me.id, { byRecent: true })]);
  const month = txn.date.slice(0, 7);
  return (
    <div className="narrow">
      <div className="screen-head"><h1>Edit {txn.kind}</h1></div>
      <section className="panel">
        <TxnForm id={id} draft={{ ...txn, amount: toInput(txn.amount, me.currency) }} accounts={accounts} categories={categories} />
      </section>
      <form action={deleteTxnAction} className="danger-row">
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="month" value={month} />
        <span className="muted">{txn.kind === 'transfer' ? 'Remove both sides of this transfer?' : 'Remove this entry?'}</span>
        <button type="submit" className="btn btn-danger">Delete</button>
      </form>
      <Link href={`/transactions?month=${month}`} className="back">Back to activity</Link>
    </div>
  );
}
