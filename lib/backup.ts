import { randomUUID } from 'node:crypto';
import { query } from './db';
import { isIsoDate } from './dates';
import { isCurrency, toInput } from './money';
import { ACCOUNT_KINDS } from './finance';

type BAccount = { id: number; name: string; kind: string; opening_balance: number; archived: boolean };
type BCategory = { id: number; name: string; kind: string; icon: string; budget: number | null; archived: boolean };
type BTxn = { account_id: number; category_id: number | null; date: string; amount: number; note: string; transfer_id: string | null };
export type Backup = { app: 'moni-track'; version: 1; currency: string; accounts: BAccount[]; categories: BCategory[]; transactions: BTxn[] };

export async function exportBackup(userId: number): Promise<Backup> {
  const [[u], accounts, categories, transactions] = await Promise.all([
    query<{ currency: string }>('select currency from users where id = $1', [userId]),
    query<BAccount>('select id, name, kind, opening_balance::float8 as opening_balance, archived from accounts where user_id = $1 order by id', [userId]),
    query<BCategory>('select id, name, kind, icon, budget::float8 as budget, archived from categories where user_id = $1 order by id', [userId]),
    query<BTxn>(
      `select account_id, category_id, date::text as date, amount::float8 as amount, note, transfer_id::text as transfer_id
       from transactions where user_id = $1 order by date, id`,
      [userId],
    ),
  ]);
  return { app: 'moni-track', version: 1, currency: u.currency, accounts, categories, transactions };
}

const csvCell = (v: string) => (/[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);

/** One row per transaction, amounts as plain decimals, for spreadsheets. */
export function backupToCsv(b: Backup): string {
  const acc = new Map(b.accounts.map((a) => [a.id, a.name]));
  const cat = new Map(b.categories.map((c) => [c.id, c.name]));
  const lines = [['date', 'account', 'category', 'amount', 'currency', 'note', 'transfer_id'].join(',')];
  for (const t of b.transactions) {
    const amount = (t.amount < 0 ? '-' : '') + toInput(t.amount, b.currency);
    lines.push([t.date, acc.get(t.account_id) ?? '', t.category_id ? cat.get(t.category_id) ?? '' : '', amount, b.currency, t.note, t.transfer_id ?? '']
      .map((v) => csvCell(String(v))).join(','));
  }
  return lines.join('\r\n') + '\r\n';
}

const isInt = (n: unknown): n is number => Number.isSafeInteger(n);
const str = (v: unknown, max: number) => typeof v === 'string' && v.length <= max;

/** Checks the whole file before anything is touched. Returns the problem, or null when it can be restored. */
export function backupProblem(b: unknown): string | null {
  const x = b as Backup;
  if (!x || x.app !== 'moni-track' || x.version !== 1) return 'This is not a moni-track backup file';
  if (!isCurrency(x.currency)) return 'The backup has an unknown currency';
  if (![x.accounts, x.categories, x.transactions].every(Array.isArray)) return 'The backup is incomplete';
  const accounts = new Set<number>();
  for (const a of x.accounts) {
    if (!isInt(a.id) || !str(a.name, 40) || !(a.kind in ACCOUNT_KINDS) || !isInt(a.opening_balance) || typeof a.archived !== 'boolean') return 'An account in the backup is damaged';
    accounts.add(a.id);
  }
  const categories = new Map<number, string>();
  for (const c of x.categories) {
    if (!isInt(c.id) || !str(c.name, 40) || !['expense', 'income'].includes(c.kind) || !str(c.icon, 16)
      || !(c.budget === null || (isInt(c.budget) && c.budget > 0)) || typeof c.archived !== 'boolean') return 'A category in the backup is damaged';
    categories.set(c.id, c.kind);
  }
  const halves = new Map<string, number>();
  for (const t of x.transactions) {
    const ok = accounts.has(t.account_id) && isIsoDate(t.date) && isInt(t.amount) && t.amount !== 0 && str(t.note, 200)
      && (t.transfer_id === null ? categories.has(t.category_id as number) : t.category_id === null && str(t.transfer_id, 36) && /^[0-9a-f-]{36}$/.test(t.transfer_id));
    if (!ok) return `A transaction on ${String(t.date)} in the backup is damaged`;
    if (t.transfer_id) halves.set(t.transfer_id, (halves.get(t.transfer_id) ?? 0) + 1);
  }
  if ([...halves.values()].some((n) => n !== 2)) return 'A transfer in the backup is missing one side';
  return null;
}

/**
 * Replaces all of the user's accounts, categories and transactions with the backup's.
 * The caller must check backupProblem first. If it fails halfway, running it again with the same file finishes it.
 */
export async function restoreBackup(userId: number, b: Backup): Promise<void> {
  await query('delete from transactions where user_id = $1', [userId]);
  await query('delete from categories where user_id = $1', [userId]);
  await query('delete from accounts where user_id = $1', [userId]);
  await query('update users set currency = $2 where id = $1', [userId, b.currency]);
  const acc = new Map<number, number>();
  for (const a of b.accounts) {
    const [r] = await query<{ id: number }>(
      'insert into accounts (user_id, name, kind, opening_balance, archived) values ($1, $2, $3, $4, $5) returning id',
      [userId, a.name, a.kind, a.opening_balance, a.archived],
    );
    acc.set(a.id, r.id);
  }
  const cat = new Map<number, number>();
  for (const c of b.categories) {
    const [r] = await query<{ id: number }>(
      'insert into categories (user_id, name, kind, icon, budget, archived) values ($1, $2, $3, $4, $5, $6) returning id',
      [userId, c.name, c.kind, c.icon, c.budget, c.archived],
    );
    cat.set(c.id, r.id);
  }
  // Transactions in one statement: there can be thousands.
  // Fresh transfer ids: the same file restored into two accounts must not link their transfers together.
  const transfers = new Map<string, string>();
  const rows = b.transactions.map((t) => ({
    ...t, account_id: acc.get(t.account_id), category_id: t.category_id && cat.get(t.category_id),
    transfer_id: t.transfer_id && (transfers.get(t.transfer_id) ?? transfers.set(t.transfer_id, randomUUID()).get(t.transfer_id)),
  }));
  await query(
    `insert into transactions (user_id, account_id, category_id, date, amount, note, transfer_id)
     select $1, account_id, category_id, date, amount, note, transfer_id
     from jsonb_to_recordset($2::jsonb) as x(account_id int, category_id int, date date, amount bigint, note text, transfer_id uuid)`,
    [userId, JSON.stringify(rows)],
  );
}
