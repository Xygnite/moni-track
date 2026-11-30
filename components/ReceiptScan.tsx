'use client';

import Link from 'next/link';
import { useState } from 'react';
import TxnForm, { type TxnDraft } from './TxnForm';
import { resizeImage } from '@/lib/resize-image';
import type { Account, Category } from '@/lib/finance';

type Scan =
  | { step: 'idle' }
  | { step: 'thinking'; preview: string }
  | { step: 'done'; preview: string; missing: string[] }
  | { step: 'error'; preview?: string; message: string; setupLink?: boolean };

const MESSAGES: Record<number, string> = {
  409: "AI isn't set up yet. Ask an admin to add a key.",
  429: "Today's free AI limit is used up. Try later or type it in.",
  401: 'Please log in again.',
};

/** The add form, plus a receipt photo that pre-fills it. Nothing is saved until the person presses Save. */
export default function ReceiptScan({ draft, accounts, categories, aiReady, isAdmin }: {
  draft: TxnDraft; accounts: Account[]; categories: Category[]; aiReady: boolean; isAdmin: boolean;
}) {
  const [scan, setScan] = useState<Scan>({ step: 'idle' });
  const [filled, setFilled] = useState(draft);
  const [version, setVersion] = useState(0); // remounts the form so it shows the receipt's values

  async function onFile(file: File | undefined) {
    if (!file) return;
    let preview: string;
    try {
      preview = await resizeImage(file, 1600, 0.85); // receipts need sharper text than meals
    } catch {
      setScan({ step: 'error', message: "Couldn't open that photo. Try another one." });
      return;
    }
    setScan({ step: 'thinking', preview });
    try {
      const res = await fetch('/api/receipt', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ image: preview }) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setScan({ step: 'error', preview, message: MESSAGES[res.status] ?? json.error ?? 'Something went wrong. Try again.', setupLink: res.status === 409 && isAdmin });
        return;
      }
      if (!json.amount) {
        setScan({ step: 'error', preview, message: "Couldn't find a total on that. Try a sharper photo or type it in." });
        return;
      }
      setFilled({ ...draft, kind: 'expense', amount: json.amount, note: json.merchant || '', date: json.date || draft.date, categoryId: json.categoryId ?? null });
      setVersion((v) => v + 1);
      const missing = [!json.categoryId && 'category', !json.date && 'date'].filter(Boolean) as string[];
      setScan({ step: 'done', preview, missing });
    } catch {
      setScan({ step: 'error', preview, message: 'No connection. Try again.' });
    }
  }

  return (
    <>
      {(aiReady || isAdmin) && (
        <section className="panel stack receipt">
          {!aiReady ? (
            <p className="muted small">Receipt scanning needs an AI key. <Link href="/admin/ai">Open AI setup</Link></p>
          ) : (
            <>
              <div className="row wrap">
                <label className="btn btn-quiet">
                  📷 Scan a receipt
                  <input type="file" accept="image/*" capture="environment" className="sr-only" disabled={scan.step === 'thinking'} onChange={(e) => onFile(e.target.files?.[0])} />
                </label>
                <label className="btn btn-quiet">
                  Choose photo
                  <input type="file" accept="image/*" className="sr-only" disabled={scan.step === 'thinking'} onChange={(e) => onFile(e.target.files?.[0])} />
                </label>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element -- a local data URL, nothing for next/image to optimise */}
              {'preview' in scan && scan.preview && <img src={scan.preview} alt="Your receipt" className="preview" />}
              {scan.step === 'thinking' && <p className="thinking" role="status">Moni is reading your receipt…</p>}
              {scan.step === 'done' && (
                <p className="ok" role="status">
                  Filled in from the receipt. Check it, then Save.{scan.missing.length > 0 && ` Couldn't read the ${scan.missing.join(' or ')}.`}
                </p>
              )}
              {scan.step === 'error' && (
                <>
                  <p className="error" role="alert">{scan.message}</p>
                  {scan.setupLink && <Link href="/admin/ai">Open AI setup</Link>}
                </>
              )}
            </>
          )}
        </section>
      )}
      <section className="panel">
        <TxnForm key={version} draft={filled} accounts={accounts} categories={categories} />
      </section>
    </>
  );
}
