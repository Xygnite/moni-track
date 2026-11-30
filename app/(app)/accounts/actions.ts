'use server';

import { revalidatePath } from 'next/cache';
import { requireUser } from '@/lib/session';
import { addAccount, parseAccountInput, updateAccount } from '@/lib/finance';
import type { FormState } from '@/components/ActionForm';

export async function saveAccountAction(_: FormState, fd: FormData): Promise<FormState> {
  const me = await requireUser();
  const input = parseAccountInput(Object.fromEntries(fd), me.currency);
  if (typeof input === 'string') return { error: input };
  const id = Number(fd.get('id'));
  if (id) {
    if (!(await updateAccount(me.id, id, input))) return { error: 'That account no longer exists' };
  } else {
    await addAccount(me.id, input);
  }
  revalidatePath('/', 'layout');
  return { ok: 'Saved' };
}
