'use server';

import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/session';
import { addTxn, deleteTxn, parseTxnInput, updateTxn } from '@/lib/finance';
import type { FormState } from '@/components/ActionForm';

const NOT_SAVED = "That couldn't be saved. Check the accounts and category.";

export async function saveTxnAction(_: FormState, fd: FormData): Promise<FormState> {
  const me = await requireUser();
  const input = parseTxnInput(Object.fromEntries(fd), me.currency);
  if (typeof input === 'string') return { error: input };
  const id = Number(fd.get('id'));
  if (id) {
    if (!(await updateTxn(me.id, id, input))) return { error: NOT_SAVED };
    redirect(`/transactions?month=${input.date.slice(0, 7)}`);
  }
  if ((await addTxn(me.id, input)) === null) return { error: NOT_SAVED };
  redirect('/');
}

export async function deleteTxnAction(fd: FormData): Promise<void> {
  const me = await requireUser();
  await deleteTxn(me.id, Number(fd.get('id')));
  redirect(`/transactions?month=${String(fd.get('month') ?? '')}`);
}
