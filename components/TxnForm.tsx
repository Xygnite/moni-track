'use client';

import { useState } from 'react';
import ActionForm from './ActionForm';
import { saveTxnAction } from '@/app/(app)/transactions/actions';
import type { Account, Category, TxnKind } from '@/lib/finance';

export type TxnDraft = { kind: TxnKind; amount: string; date: string; note: string; accountId: number | null; categoryId: number | null; toAccountId: number | null };

const KINDS: [TxnKind, string][] = [['expense', 'Expense'], ['income', 'Income'], ['transfer', 'Transfer']];

/** Quick-add and edit. The amount has focus first; categories come ordered by last use. */
export default function TxnForm({ id, draft, accounts, categories }: { id?: number; draft: TxnDraft; accounts: Account[]; categories: Category[] }) {
  const [kind, setKind] = useState(draft.kind);
  // A saved transfer can't turn into spending (or back): it is two linked rows.
  const kinds = id ? KINDS.filter(([k]) => (draft.kind === 'transfer') === (k === 'transfer')) : KINDS;
  const shown = categories.filter((c) => c.kind === kind && (!c.archived || c.id === draft.categoryId));
  const open = accounts.filter((a) => !a.archived || a.id === draft.accountId || a.id === draft.toAccountId);
  return (
    <ActionForm action={saveTxnAction} submit={id ? 'Save changes' : 'Save'}>
      {id && <input type="hidden" name="id" value={id} />}
      {kinds.length > 1 ? (
        <fieldset className="chips">
          <legend className="sr-only">Type</legend>
          {kinds.map(([k, label]) => (
            <label key={k} className="chip">
              <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
      ) : (
        <input type="hidden" name="kind" value={kind} />
      )}
      <label className="field">
        Amount
        <input name="amount" className="amount-input" inputMode="decimal" autoComplete="off" defaultValue={draft.amount} placeholder="0" autoFocus={!id} required />
      </label>
      {kind === 'transfer' ? (
        <div className="grid2">
          <AccountSelect name="accountId" label="From" accounts={open} value={draft.accountId} />
          <AccountSelect name="toAccountId" label="To" accounts={open} value={draft.toAccountId ?? open.find((a) => a.id !== draft.accountId)?.id ?? null} />
        </div>
      ) : (
        <>
          <fieldset className="chips" key={kind}>
            <legend>Category</legend>
            {shown.map((c, i) => (
              <label key={c.id} className="chip">
                <input type="radio" name="categoryId" value={c.id} defaultChecked={draft.categoryId ? c.id === draft.categoryId : i === 0} required />
                <span>{c.icon} {c.name}</span>
              </label>
            ))}
            {shown.length === 0 && <p className="muted small">No {kind} categories yet. Add one under Budgets.</p>}
          </fieldset>
          <AccountSelect name="accountId" label="Account" accounts={open} value={draft.accountId} />
        </>
      )}
      <div className="grid2">
        <label className="field">
          Date
          <input name="date" type="date" defaultValue={draft.date} required />
        </label>
        <label className="field">
          Note
          <input name="note" defaultValue={draft.note} maxLength={200} placeholder="optional" />
        </label>
      </div>
    </ActionForm>
  );
}

function AccountSelect({ name, label, accounts, value }: { name: string; label: string; accounts: Account[]; value: number | null }) {
  return (
    <label className="field">
      {label}
      <select name={name} defaultValue={value ?? accounts[0]?.id} required>
        {accounts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
      </select>
    </label>
  );
}
