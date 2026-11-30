import { randomUUID } from 'node:crypto';
import { query } from './db';
import { isIsoDate, monthRange } from './dates';
import { parseAmount } from './money';

// Postgres bigint comes back as a string; ::float8 gives a JS number, exact for anything under 2^53 minor units.

export const ACCOUNT_KINDS = { cash: 'Cash', bank: 'Bank', card: 'Card', ewallet: 'E-wallet', savings: 'Savings' } as const;
export type AccountKind = keyof typeof ACCOUNT_KINDS;
export type Account = { id: number; name: string; kind: AccountKind; opening_balance: number; archived: boolean; balance: number };
export type AccountInput = { name: string; kind: AccountKind; opening: number; archived: boolean };

export type CategoryKind = 'expense' | 'income';
export type Category = { id: number; name: string; kind: CategoryKind; icon: string; budget: number | null; archived: boolean };
export type CategoryInput = Omit<Category, 'id'>;

export type TxnKind = CategoryKind | 'transfer';
/** amount is positive; the kind says which way the money went. */
export type TxnInput = { kind: TxnKind; amount: number; date: string; note: string; accountId: number; categoryId: number | null; toAccountId: number | null };
export type TxnRow = {
  id: number; date: string; amount: number; note: string; is_transfer: boolean;
  account_name: string; other_account_name: string | null; category_name: string | null; icon: string | null;
};

const text = (v: unknown, max: number) => String(v ?? '').trim().slice(0, max);
const id = (v: unknown) => (Number.isInteger(Number(v)) && Number(v) > 0 ? Number(v) : null);

/** Opening balances may be negative (a card you owe on), so a leading minus is kept. */
function signedAmount(v: unknown, currency: string): number | null {
  const s = String(v ?? '').trim();
  if (s === '' || /^-?\s*0*([.,]0*)?$/.test(s)) return 0;
  const n = parseAmount(s, currency);
  return n === null ? null : s.startsWith('-') ? -n : n;
}

// ---------- Accounts ----------

export function parseAccountInput(raw: Record<string, unknown>, currency: string): AccountInput | string {
  const name = text(raw.name, 40);
  if (!name) return 'Give the account a name';
  if (!(String(raw.kind) in ACCOUNT_KINDS)) return 'Pick an account type';
  const opening = signedAmount(raw.opening, currency);
  if (opening === null) return 'Starting balance must be a number';
  return { name, kind: raw.kind as AccountKind, opening, archived: raw.archived === 'on' || raw.archived === true };
}

export async function listAccounts(userId: number): Promise<Account[]> {
  return query<Account>(
    `select a.id, a.name, a.kind, a.opening_balance::float8 as opening_balance, a.archived,
       (a.opening_balance + coalesce(sum(t.amount), 0))::float8 as balance
     from accounts a left join transactions t on t.account_id = a.id
     where a.user_id = $1 group by a.id order by a.archived, a.id`,
    [userId],
  );
}

export async function addAccount(userId: number, a: AccountInput): Promise<number> {
  const [row] = await query<{ id: number }>(
    'insert into accounts (user_id, name, kind, opening_balance, archived) values ($1, $2, $3, $4, $5) returning id',
    [userId, a.name, a.kind, a.opening, a.archived],
  );
  return row.id;
}

export async function updateAccount(userId: number, accountId: number, a: AccountInput): Promise<boolean> {
  const rows = await query(
    'update accounts set name = $3, kind = $4, opening_balance = $5, archived = $6 where id = $1 and user_id = $2 returning id',
    [accountId, userId, a.name, a.kind, a.opening, a.archived],
  );
  return rows.length > 0;
}

// ---------- Categories ----------

export const STARTER_CATEGORIES: [string, CategoryKind, string][] = [
  ['Food & drinks', 'expense', '🍜'], ['Groceries', 'expense', '🛒'], ['Transport', 'expense', '🚌'],
  ['Shopping', 'expense', '🛍️'], ['Bills', 'expense', '💡'], ['Home', 'expense', '🏠'], ['Health', 'expense', '💊'],
  ['Fun', 'expense', '🎈'], ['Other', 'expense', '✨'], ['Salary', 'income', '💼'], ['Gifts', 'income', '🎁'],
  ['Other income', 'income', '🌱'],
];

export function parseCategoryInput(raw: Record<string, unknown>, currency: string): CategoryInput | string {
  const name = text(raw.name, 40);
  if (!name) return 'Give the category a name';
  if (raw.kind !== 'expense' && raw.kind !== 'income') return 'Pick expense or income';
  const icon = [...text(raw.icon, 16)].slice(0, 2).join(''); // one emoji, which can be two code points
  let budget: number | null = null;
  if (String(raw.budget ?? '').trim()) {
    budget = parseAmount(raw.budget, currency);
    if (budget === null) return 'Monthly budget must be more than 0, or left empty';
  }
  return { name, kind: raw.kind, icon, budget: raw.kind === 'expense' ? budget : null, archived: raw.archived === 'on' || raw.archived === true };
}

const CATEGORY_COLUMNS = 'c.id, c.name, c.kind, c.icon, c.budget::float8 as budget, c.archived';

/** byRecent puts the most recently used first, for the quick-add chips. */
export async function listCategories(userId: number, opts: { byRecent?: boolean } = {}): Promise<Category[]> {
  const order = opts.byRecent
    ? '(select max(t.id) from transactions t where t.category_id = c.id) desc nulls last, c.id'
    : 'c.archived, c.kind desc, c.id';
  return query<Category>(`select ${CATEGORY_COLUMNS} from categories c where c.user_id = $1 order by ${order}`, [userId]);
}

export async function addCategory(userId: number, c: CategoryInput): Promise<number> {
  const [row] = await query<{ id: number }>(
    'insert into categories (user_id, name, kind, icon, budget, archived) values ($1, $2, $3, $4, $5, $6) returning id',
    [userId, c.name, c.kind, c.icon, c.budget, c.archived],
  );
  return row.id;
}

/** The kind can't change once used: old transactions would flip from spending to income. */
export async function updateCategory(userId: number, categoryId: number, c: CategoryInput): Promise<boolean> {
  const rows = await query(
    'update categories set name = $3, icon = $4, budget = $5, archived = $6 where id = $1 and user_id = $2 and kind = $7 returning id',
    [categoryId, userId, c.name, c.icon, c.budget, c.archived, c.kind],
  );
  return rows.length > 0;
}

// ---------- First login ----------

export async function completeSetup(userId: number, currency: string, account: AccountInput): Promise<void> {
  // Claimed first, so a double submit can't seed everything twice.
  const claimed = await query('update users set currency = $2, set_up = true where id = $1 and not set_up returning id', [userId, currency]);
  if (claimed.length === 0) return;
  await addAccount(userId, account);
  for (const [name, kind, icon] of STARTER_CATEGORIES) {
    await addCategory(userId, { name, kind, icon, budget: null, archived: false });
  }
}

// ---------- Transactions ----------

export function parseTxnInput(raw: Record<string, unknown>, currency: string): TxnInput | string {
  const kind = raw.kind as TxnKind;
  if (!['expense', 'income', 'transfer'].includes(kind)) return 'Pick expense, income or transfer';
  const amount = parseAmount(raw.amount, currency);
  if (amount === null) return 'Enter an amount more than 0';
  if (!isIsoDate(raw.date)) return 'Pick a valid date';
  const accountId = id(raw.accountId);
  if (!accountId) return 'Pick an account';
  const input: TxnInput = { kind, amount, date: raw.date, note: text(raw.note, 200), accountId, categoryId: null, toAccountId: null };
  if (kind === 'transfer') {
    input.toAccountId = id(raw.toAccountId);
    if (!input.toAccountId || input.toAccountId === accountId) return 'Pick two different accounts';
  } else {
    input.categoryId = id(raw.categoryId);
    if (!input.categoryId) return 'Pick a category';
  }
  return input;
}

const signed = (t: TxnInput) => (t.kind === 'expense' ? -t.amount : t.amount);

/** Returns the new id, or null when an account or category isn't the user's (or is the wrong kind). */
export async function addTxn(userId: number, t: TxnInput): Promise<number | null> {
  if (t.kind === 'transfer') {
    // Both rows in one statement, so a transfer is never half-saved.
    const rows = await query<{ id: number }>(
      `insert into transactions (user_id, account_id, date, amount, note, transfer_id)
       select $1::int, v.account_id, $4::date, v.amount, $6::text, $7::uuid
       from (values ($2::int, -$5::bigint), ($3::int, $5::bigint)) as v(account_id, amount)
       where (select count(*) from accounts where user_id = $1 and id in ($2, $3) and not archived) = 2
       returning id`,
      [userId, t.accountId, t.toAccountId, t.date, t.amount, t.note, randomUUID()],
    );
    return rows[0]?.id ?? null;
  }
  const [row] = await query<{ id: number }>(
    `insert into transactions (user_id, account_id, category_id, date, amount, note)
     select $1::int, $2::int, $3::int, $4::date, $5::bigint, $6::text
     where exists (select 1 from accounts where id = $2 and user_id = $1 and not archived)
       and exists (select 1 from categories where id = $3 and user_id = $1 and kind = $7)
     returning id`,
    [userId, t.accountId, t.categoryId, t.date, signed(t), t.note, t.kind],
  );
  return row?.id ?? null;
}

export async function getTxn(userId: number, txnId: number): Promise<TxnInput | null> {
  const [r] = await query<{
    date: string; amount: number; note: string; account_id: number; category_id: number | null;
    category_kind: CategoryKind | null; other_account_id: number | null;
  }>(
    `select t.date::text as date, t.amount::float8 as amount, t.note, t.account_id, t.category_id, c.kind as category_kind,
       (select p.account_id from transactions p where p.transfer_id = t.transfer_id and p.id <> t.id) as other_account_id
     from transactions t left join categories c on c.id = t.category_id
     where t.id = $1 and t.user_id = $2`,
    [txnId, userId],
  );
  if (!r) return null;
  const base = { amount: Math.abs(r.amount), date: r.date, note: r.note };
  if (r.category_id === null) {
    const out = r.amount < 0;
    return { ...base, kind: 'transfer', categoryId: null, accountId: out ? r.account_id : r.other_account_id!, toAccountId: out ? r.other_account_id : r.account_id };
  }
  return { ...base, kind: r.category_kind!, accountId: r.account_id, categoryId: r.category_id, toAccountId: null };
}

/** A transfer stays a transfer; expense and income can swap (the category decides). */
export async function updateTxn(userId: number, txnId: number, t: TxnInput): Promise<boolean> {
  if (t.kind === 'transfer') {
    const rows = await query(
      `update transactions set
         account_id = case when amount < 0 then $3::int else $4::int end,
         amount = case when amount < 0 then -$5::bigint else $5::bigint end,
         date = $6, note = $7
       where user_id = $2 and transfer_id = (select transfer_id from transactions where id = $1 and user_id = $2)
         and (select count(*) from accounts where user_id = $2 and id in ($3, $4)) = 2
       returning id`,
      [txnId, userId, t.accountId, t.toAccountId, t.amount, t.date, t.note],
    );
    return rows.length > 0;
  }
  const rows = await query(
    `update transactions set account_id = $3, category_id = $4, date = $5, amount = $6, note = $7
     where id = $1 and user_id = $2 and transfer_id is null
       and exists (select 1 from accounts where id = $3 and user_id = $2)
       and exists (select 1 from categories where id = $4 and user_id = $2 and kind = $8)
     returning id`,
    [txnId, userId, t.accountId, t.categoryId, t.date, signed(t), t.note, t.kind],
  );
  return rows.length > 0;
}

/** Deleting either half of a transfer deletes both. */
export async function deleteTxn(userId: number, txnId: number): Promise<boolean> {
  const rows = await query(
    `delete from transactions where user_id = $2
       and (id = $1 or transfer_id = (select transfer_id from transactions where id = $1 and user_id = $2))
     returning id`,
    [txnId, userId],
  );
  return rows.length > 0;
}

export type TxnFilter = { month: string; accountId?: number | null; categoryId?: number | null; q?: string; limit?: number };

/** Without an account filter a transfer shows once, as its outgoing half ("Bank → Cash"). */
export async function listTxns(userId: number, f: TxnFilter): Promise<TxnRow[]> {
  const params: unknown[] = [userId, ...monthRange(f.month)];
  const where = ['t.user_id = $1', 't.date >= $2', 't.date < $3'];
  if (f.accountId) where.push(`t.account_id = $${params.push(f.accountId)}`);
  else where.push('not (t.transfer_id is not null and t.amount > 0)');
  if (f.categoryId) where.push(`t.category_id = $${params.push(f.categoryId)}`);
  if (f.q) where.push(`(t.note ilike $${params.push(`%${f.q.replace(/[\\%_]/g, '\\$&')}%`)} or c.name ilike $${params.length})`);
  return query<TxnRow>(
    `select t.id, t.date::text as date, t.amount::float8 as amount, t.note, t.transfer_id is not null as is_transfer,
       a.name as account_name, c.name as category_name, c.icon,
       (select oa.name from transactions p join accounts oa on oa.id = p.account_id
        where p.transfer_id = t.transfer_id and p.id <> t.id) as other_account_name
     from transactions t join accounts a on a.id = t.account_id left join categories c on c.id = t.category_id
     where ${where.join(' and ')}
     order by t.date desc, t.id desc limit ${Math.min(f.limit ?? 500, 500)}`,
    params,
  );
}

/** The account used last, so quick-add can start there. */
export async function lastAccountId(userId: number): Promise<number | null> {
  const [r] = await query<{ account_id: number }>(
    'select account_id from transactions where user_id = $1 and transfer_id is null order by id desc limit 1',
    [userId],
  );
  return r?.account_id ?? null;
}

// ---------- Month summary ----------

export type CategorySpend = Category & { total: number };
export type MonthSummary = {
  income: number; spent: number;
  /** Sum of the monthly budgets, and what was spent in those budgeted categories. */
  budget: number; budgetSpent: number;
  categories: CategorySpend[];
};

export async function monthSummary(userId: number, month: string): Promise<MonthSummary> {
  const [from, to] = monthRange(month);
  const categories = await query<CategorySpend>(
    `select ${CATEGORY_COLUMNS}, coalesce(sum(t.amount), 0)::float8 as total
     from categories c left join transactions t on t.category_id = c.id and t.date >= $2 and t.date < $3
     where c.user_id = $1 group by c.id order by c.id`,
    [userId, from, to],
  );
  const s: MonthSummary = { income: 0, spent: 0, budget: 0, budgetSpent: 0, categories };
  for (const c of categories) {
    if (c.kind === 'income') { s.income += c.total; continue; }
    s.spent -= c.total; // refunds into an expense category lower the spending
    if (c.budget && !c.archived) { s.budget += c.budget; s.budgetSpent -= c.total; }
  }
  return s;
}
