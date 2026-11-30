import { test, expect, beforeEach } from 'vitest';
import { freshDb } from './helpers/db';
import { query } from '@/lib/db';
import { createUser } from '@/lib/users';
import {
  addAccount, addCategory, addTxn, completeSetup, deleteTxn, getTxn, lastAccountId, listAccounts, listCategories,
  listTxns, monthSummary, parseAccountInput, parseCategoryInput, parseTxnInput, updateAccount, updateCategory, updateTxn,
  STARTER_CATEGORIES, type TxnInput,
} from '@/lib/finance';

let a: number;
let b: number;
let wallet: number;
let bank: number;
let food: number;
let salary: number;
const M = '2026-11';
const D = '2026-11-15';
const exp = (over: Partial<TxnInput> = {}): TxnInput =>
  ({ kind: 'expense', amount: 1250, date: D, note: '', accountId: wallet, categoryId: food, toAccountId: null, ...over });

beforeEach(async () => {
  await freshDb();
  a = (await createUser('amy', 'amy password', 'user')).id;
  b = (await createUser('ben', 'ben password', 'user')).id;
  wallet = await addAccount(a, { name: 'Wallet', kind: 'cash', opening: 10000, archived: false });
  bank = await addAccount(a, { name: 'Bank', kind: 'bank', opening: 0, archived: false });
  food = await addCategory(a, { name: 'Food', kind: 'expense', icon: '🍜', budget: 50000, archived: false });
  salary = await addCategory(a, { name: 'Salary', kind: 'income', icon: '💼', budget: null, archived: false });
});

test('setup seeds categories and the first account once', async () => {
  await completeSetup(b, 'IDR', { name: 'Dompet', kind: 'cash', opening: 50000, archived: false });
  await completeSetup(b, 'IDR', { name: 'Dompet', kind: 'cash', opening: 50000, archived: false }); // double submit
  expect(await listAccounts(b)).toMatchObject([{ name: 'Dompet', balance: 50000 }]);
  expect(await listCategories(b)).toHaveLength(STARTER_CATEGORIES.length);
  const [u] = await query<{ currency: string; set_up: boolean }>('select currency, set_up from users where id = $1', [b]);
  expect(u).toEqual({ currency: 'IDR', set_up: true });
});

test('expenses and income move balances; amounts are signed in the database', async () => {
  await addTxn(a, exp());
  await addTxn(a, exp({ kind: 'income', amount: 300000, categoryId: salary, accountId: bank }));
  const accounts = await listAccounts(a);
  expect(accounts.find((x) => x.id === wallet)!.balance).toBe(10000 - 1250);
  expect(accounts.find((x) => x.id === bank)!.balance).toBe(300000);
  const rows = await query<{ amount: string }>('select amount::text from transactions where user_id = $1 order by id', [a]);
  expect(rows.map((r) => r.amount)).toEqual(['-1250', '300000']);
  expect(await lastAccountId(a)).toBe(bank);
});

test('a category of the wrong kind or another user is refused', async () => {
  expect(await addTxn(a, exp({ categoryId: salary }))).toBeNull(); // expense into an income category
  const bensCat = await addCategory(b, { name: 'X', kind: 'expense', icon: '', budget: null, archived: false });
  const bensAcc = await addAccount(b, { name: 'B', kind: 'cash', opening: 0, archived: false });
  expect(await addTxn(a, exp({ categoryId: bensCat }))).toBeNull();
  expect(await addTxn(a, exp({ accountId: bensAcc }))).toBeNull();
  expect(await addTxn(a, exp({ kind: 'transfer', categoryId: null, toAccountId: bensAcc }))).toBeNull();
  expect(await query('select 1 from transactions')).toHaveLength(0);
});

test('a transfer is two linked rows, left out of spending, edited and deleted together', async () => {
  const id = await addTxn(a, exp({ kind: 'transfer', amount: 4000, categoryId: null, accountId: wallet, toAccountId: bank }));
  expect(id).not.toBeNull();
  let accounts = await listAccounts(a);
  expect(accounts.map((x) => x.balance)).toEqual([6000, 4000]);
  expect((await monthSummary(a, M)).spent).toBe(0);
  expect(await listTxns(a, { month: M })).toHaveLength(1); // shown once without an account filter
  expect(await listTxns(a, { month: M, accountId: bank })).toMatchObject([{ amount: 4000, other_account_name: 'Wallet' }]);

  // either half opens as the same transfer
  const [other] = await query<{ id: number }>('select id from transactions where user_id = $1 and id <> $2', [a, id]);
  const expected = { kind: 'transfer', amount: 4000, accountId: wallet, toAccountId: bank, categoryId: null };
  expect(await getTxn(a, id!)).toMatchObject(expected);
  expect(await getTxn(a, other.id)).toMatchObject(expected);

  expect(await updateTxn(a, other.id, { ...exp(), kind: 'transfer', amount: 1000, categoryId: null, accountId: bank, toAccountId: wallet })).toBe(true);
  accounts = await listAccounts(a);
  expect(accounts.map((x) => x.balance)).toEqual([11000, -1000]);
  expect(await updateTxn(a, id!, exp())).toBe(false); // a transfer can't become an expense

  expect(await deleteTxn(b, id!)).toBe(false);
  expect(await deleteTxn(a, id!)).toBe(true);
  expect(await query('select 1 from transactions')).toHaveLength(0);
});

test("user B cannot read, change or delete user A's transaction", async () => {
  const id = (await addTxn(a, exp()))!;
  expect(await getTxn(b, id)).toBeNull();
  expect(await updateTxn(b, id, exp())).toBe(false);
  expect(await deleteTxn(b, id)).toBe(false);
  expect(await listTxns(b, { month: M })).toEqual([]);
  expect(await updateAccount(b, wallet, { name: 'Hacked', kind: 'cash', opening: 0, archived: false })).toBe(false);
  expect(await updateCategory(b, food, { name: 'Hacked', kind: 'expense', icon: '', budget: null, archived: false })).toBe(false);
  expect((await getTxn(a, id))?.amount).toBe(1250);
});

test('expense can become income by picking an income category', async () => {
  const id = (await addTxn(a, exp()))!;
  expect(await updateTxn(a, id, exp({ kind: 'income', categoryId: salary, amount: 999 }))).toBe(true);
  expect(await getTxn(a, id)).toMatchObject({ kind: 'income', amount: 999, categoryId: salary });
});

test('month summary: budgets, refunds and other months', async () => {
  const groceries = await addCategory(a, { name: 'Groceries', kind: 'expense', icon: '', budget: null, archived: false });
  await addTxn(a, exp({ amount: 20000 }));
  await addTxn(a, exp({ amount: 5000, date: '2026-11-30' }));
  await addTxn(a, exp({ kind: 'income', amount: 1000, categoryId: food })).catch(() => null); // wrong kind: refused
  await query("insert into transactions (user_id, account_id, category_id, date, amount) values ($1, $2, $3, '2026-11-20', 2000)", [a, wallet, food]); // a refund
  await addTxn(a, exp({ amount: 7000, categoryId: groceries }));
  await addTxn(a, exp({ amount: 99999, date: '2026-12-01' }));
  await addTxn(a, exp({ kind: 'income', amount: 300000, categoryId: salary }));
  const s = await monthSummary(a, M);
  expect(s.income).toBe(300000);
  expect(s.spent).toBe(20000 + 5000 - 2000 + 7000);
  expect(s.budget).toBe(50000);
  expect(s.budgetSpent).toBe(23000); // groceries has no budget
  expect(s.categories.find((c) => c.id === food)!.total).toBe(-23000);
});

test('listTxns filters and search', async () => {
  await addTxn(a, exp({ note: 'Lunch with Sam' }));
  await addTxn(a, exp({ note: '100% juice', accountId: bank }));
  expect(await listTxns(a, { month: M, q: 'sam' })).toHaveLength(1);
  expect(await listTxns(a, { month: M, q: '100%' })).toHaveLength(1);
  expect(await listTxns(a, { month: M, q: 'food' })).toHaveLength(2); // category name
  expect(await listTxns(a, { month: M, accountId: bank })).toHaveLength(1);
  expect(await listTxns(a, { month: M, categoryId: salary })).toHaveLength(0);
  expect(await listTxns(a, { month: '2026-10' })).toHaveLength(0);
  expect((await listTxns(a, { month: M }))[0].date).toBe(D);
});

test('parsers', () => {
  const raw = { kind: 'expense', amount: '12.50', date: D, accountId: '3', categoryId: '4', note: '  hi ' };
  expect(parseTxnInput(raw, 'USD')).toEqual({ kind: 'expense', amount: 1250, date: D, note: 'hi', accountId: 3, categoryId: 4, toAccountId: null });
  expect(parseTxnInput({ ...raw, amount: '0' }, 'USD')).toBeTypeOf('string');
  expect(parseTxnInput({ ...raw, date: '2026-02-30' }, 'USD')).toBeTypeOf('string');
  expect(parseTxnInput({ ...raw, categoryId: '' }, 'USD')).toBeTypeOf('string');
  expect(parseTxnInput({ ...raw, kind: 'transfer', toAccountId: '3' }, 'USD')).toBeTypeOf('string');
  expect(parseTxnInput({ ...raw, kind: 'transfer', toAccountId: '5' }, 'USD')).toMatchObject({ categoryId: null, toAccountId: 5 });
  expect(parseTxnInput({ ...raw, kind: 'gift' }, 'USD')).toBeTypeOf('string');

  expect(parseAccountInput({ name: 'Card', kind: 'card', opening: '-1,200.50' }, 'USD')).toEqual({ name: 'Card', kind: 'card', opening: -120050, archived: false });
  expect(parseAccountInput({ name: 'X', kind: 'cash', opening: '' }, 'USD')).toMatchObject({ opening: 0 });
  expect(parseAccountInput({ name: 'X', kind: 'cash', opening: '0' }, 'USD')).toMatchObject({ opening: 0 });
  expect(parseAccountInput({ name: 'X', kind: 'cash', opening: 'abc' }, 'USD')).toBeTypeOf('string');
  expect(parseAccountInput({ name: '', kind: 'cash' }, 'USD')).toBeTypeOf('string');
  expect(parseAccountInput({ name: 'X', kind: 'gold' }, 'USD')).toBeTypeOf('string');

  expect(parseCategoryInput({ name: 'Food', kind: 'expense', icon: '🍜', budget: '500' }, 'USD')).toEqual({ name: 'Food', kind: 'expense', icon: '🍜', budget: 50000, archived: false });
  expect(parseCategoryInput({ name: 'Pay', kind: 'income', budget: '500' }, 'USD')).toMatchObject({ budget: null });
  expect(parseCategoryInput({ name: 'Food', kind: 'expense', budget: 'lots' }, 'USD')).toBeTypeOf('string');
  expect(parseCategoryInput({ name: 'Food', kind: 'expense', archived: 'on' }, 'USD')).toMatchObject({ archived: true, budget: null });
});
