'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { logout } from '@/lib/auth';
import { clearSessionCookie, requireUser, sessionToken } from '@/lib/session';
import { changeOwnPassword, setTheme, UserError } from '@/lib/users';
import { backupProblem, restoreBackup, type Backup } from '@/lib/backup';
import type { FormState } from '@/components/ActionForm';

export async function changePasswordAction(_: FormState, fd: FormData): Promise<FormState> {
  const me = await requireUser();
  if (fd.get('next') !== fd.get('confirm')) return { error: "New passwords don't match" };
  try {
    await changeOwnPassword(me.id, String(fd.get('current') ?? ''), String(fd.get('next') ?? ''));
    return { ok: 'Password changed' };
  } catch (e) {
    if (e instanceof UserError) return { error: e.message };
    throw e;
  }
}

export async function saveThemeAction(_: FormState, fd: FormData): Promise<FormState> {
  const me = await requireUser();
  try {
    await setTheme(me.id, String(fd.get('theme') ?? ''));
  } catch (e) {
    if (e instanceof UserError) return { error: e.message };
    throw e;
  }
  revalidatePath('/', 'layout');
  return { ok: 'Theme saved' };
}

export async function restoreAction(_: FormState, fd: FormData): Promise<FormState> {
  const me = await requireUser();
  const file = fd.get('file');
  if (!(file instanceof File) || file.size === 0) return { error: 'Pick a backup file' };
  let data: unknown;
  try {
    data = JSON.parse(await file.text());
  } catch {
    return { error: 'That file is not a moni-track backup' };
  }
  const problem = backupProblem(data);
  if (problem) return { error: `${problem}. Nothing was changed.` };
  await restoreBackup(me.id, data as Backup);
  revalidatePath('/', 'layout');
  const b = data as Backup;
  return { ok: `Restored ${b.accounts.length} accounts, ${b.categories.length} categories and ${b.transactions.length} transactions` };
}

export async function logoutAction(): Promise<void> {
  const token = await sessionToken();
  if (token) await logout(token);
  await clearSessionCookie();
  redirect('/login');
}
