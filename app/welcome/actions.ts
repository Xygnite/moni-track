'use server';

import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/session';
import { isCurrency } from '@/lib/money';
import { completeSetup, parseAccountInput } from '@/lib/finance';
import type { FormState } from '@/components/ActionForm';

export async function setupAction(_: FormState, fd: FormData): Promise<FormState> {
  const me = await requireUser();
  if (me.set_up) redirect('/');
  const currency = String(fd.get('currency'));
  if (!isCurrency(currency)) return { error: 'Pick a currency' };
  const account = parseAccountInput(Object.fromEntries(fd), currency);
  if (typeof account === 'string') return { error: account };
  await completeSetup(me.id, currency, account);
  redirect('/');
}
