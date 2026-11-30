import { test, expect, beforeEach } from 'vitest';
import { freshDb } from './helpers/db';
import { createUser } from '@/lib/users';
import { addAccount, addCategory, addTxn, listAccounts, listTxns, monthSummary, updateAccount } from '@/lib/finance';
import { backupProblem, backupToCsv, exportBackup, restoreBackup } from '@/lib/backup';

let a: number;
let b: number;

beforeEach(async () => {
  await freshDb();
  a = (await createUser('amy', 'amy password', 'user')).id;
  b = (await createUser('ben', 'ben password', 'user')).id;
  const wallet = await addAccount(a, { name: 'Wallet, "main"', kind: 'cash', opening: 10000, archived: false });
  const bank = await addAccount(a, { name: 'Bank', kind: 'bank', opening: -500, archived: false });
  const food = await addCategory(a, { name: 'Food', kind: 'expense', icon: '🍜', budget: 50000, archived: false });
  await addTxn(a, { kind: 'expense', amount: 1250, date: '2026-11-02', note: 'line\nbreak', accountId: wallet, categoryId: food, toAccountId: null });
  await addTxn(a, { kind: 'transfer', amount: 300, date: '2026-11-03', note: '', accountId: wallet, toAccountId: bank, categoryId: null });
  await updateAccount(a, bank, { name: 'Bank', kind: 'bank', opening: -500, archived: true });
});

test('export, then restore into another user, gives the same books', async () => {
  const backup = await exportBackup(a);
  expect(backupProblem(backup)).toBeNull();
  expect(backup.transactions).toHaveLength(3);
  await addAccount(b, { name: 'Old', kind: 'cash', opening: 1, archived: false }); // replaced by the restore
  await restoreBackup(b, JSON.parse(JSON.stringify(backup)));
  expect((await listAccounts(b)).map(({ name, balance, archived }) => ({ name, balance, archived })))
    .toEqual((await listAccounts(a)).map(({ name, balance, archived }) => ({ name, balance, archived })));
  expect(await monthSummary(b, '2026-11')).toMatchObject({ spent: 1250, budget: 50000 });
  expect(await listTxns(b, { month: '2026-11' })).toHaveLength(2);
  // restoring twice is harmless
  await restoreBackup(b, backup);
  expect(await listTxns(b, { month: '2026-11' })).toHaveLength(2);
  // amy's books are untouched
  expect(await listTxns(a, { month: '2026-11' })).toHaveLength(2);
});

test('CSV has one row per transaction, quoted where needed', async () => {
  const csv = backupToCsv(await exportBackup(a));
  const lines = csv.trim().split('\r\n');
  expect(lines[0]).toBe('date,account,category,amount,currency,note,transfer_id');
  expect(lines[1]).toBe('2026-11-02,"Wallet, ""main""",Food,-12.50,USD,"line\nbreak",');
  expect(csv).toContain(',-3.00,USD,,');
});

test('damaged backups are refused before anything changes', async () => {
  const good = await exportBackup(a);
  const clone = () => JSON.parse(JSON.stringify(good));
  expect(backupProblem(null)).toBeTypeOf('string');
  expect(backupProblem({ ...clone(), app: 'other' })).toBeTypeOf('string');
  expect(backupProblem({ ...clone(), currency: 'XYZ' })).toBeTypeOf('string');
  const badAmount = clone(); badAmount.transactions[0].amount = 1.5;
  expect(backupProblem(badAmount)).toBeTypeOf('string');
  const badRef = clone(); badRef.transactions[0].account_id = 999999;
  expect(backupProblem(badRef)).toBeTypeOf('string');
  const halfTransfer = clone(); halfTransfer.transactions.pop();
  expect(backupProblem(halfTransfer)).toBeTypeOf('string');
  const badDate = clone(); badDate.transactions[0].date = '2026-02-31';
  expect(backupProblem(badDate)).toBeTypeOf('string');
});
