'use server';

import { revalidatePath } from 'next/cache';
import { requireUser } from '@/lib/session';
import { addCategory, parseCategoryInput, updateCategory } from '@/lib/finance';
import type { FormState } from '@/components/ActionForm';

export async function saveCategoryAction(_: FormState, fd: FormData): Promise<FormState> {
  const me = await requireUser();
  const input = parseCategoryInput(Object.fromEntries(fd), me.currency);
  if (typeof input === 'string') return { error: input };
  const id = Number(fd.get('id'));
  if (id) {
    if (!(await updateCategory(me.id, id, input))) return { error: 'That category no longer exists' };
  } else {
    await addCategory(me.id, input);
  }
  revalidatePath('/', 'layout');
  return { ok: 'Saved' };
}
