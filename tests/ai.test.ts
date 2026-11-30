import { test, expect, beforeEach } from 'vitest';
import { randomBytes } from 'node:crypto';
import { freshDb } from './helpers/db';
import { addProvider, listProviders } from '@/lib/ai-settings';
import { AiError, analyzeReceipt, parseReceipt } from '@/lib/ai';

process.env.ENCRYPTION_KEY = randomBytes(32).toString('base64');
const TODAY = '2026-11-30';
const CATS = [{ id: 1, name: 'Food & drinks' }, { id: 2, name: 'Groceries' }];

beforeEach(freshDb);

test('parseReceipt turns a reply into a draft in minor units', () => {
  const reply = '```json\n{"total": 12.5, "merchant": " Corner Cafe ", "date": "2026-11-29", "category": "food & drinks"}\n```';
  expect(parseReceipt(reply, 'USD', CATS, TODAY)).toEqual({ amount: 1250, merchant: 'Corner Cafe', date: '2026-11-29', categoryId: 1 });
  expect(parseReceipt('{"total": 125000, "category": "Groceries"}', 'IDR', CATS, TODAY)).toMatchObject({ amount: 125000, categoryId: 2, date: null, merchant: '' });
  expect(parseReceipt('{"total": 0.1}', 'USD', CATS, TODAY).amount).toBe(10); // no float drift
  expect(parseReceipt('{"total": 19.999}', 'USD', CATS, TODAY).amount).toBe(2000);
  expect(parseReceipt('{"total": "1,250.00"}', 'USD', CATS, TODAY).amount).toBe(125000);
});

test('parseReceipt drops what it cannot trust', () => {
  expect(parseReceipt('{"total": null}', 'USD', CATS, TODAY).amount).toBeNull();
  expect(parseReceipt('not json at all', 'USD', CATS, TODAY)).toEqual({ amount: null, merchant: '', date: null, categoryId: null });
  expect(parseReceipt('{"total": -5}', 'USD', CATS, TODAY).amount).toBeNull();
  expect(parseReceipt('{"total": 5, "date": "2027-11-29"}', 'USD', CATS, TODAY).date).toBeNull(); // future: misread year
  expect(parseReceipt('{"total": 5, "date": "2026-02-30"}', 'USD', CATS, TODAY).date).toBeNull();
  expect(parseReceipt('{"total": 5, "category": "Travel"}', 'USD', CATS, TODAY).categoryId).toBeNull();
});

test('analyzeReceipt sends the photo and falls back to the next service', async () => {
  await addProvider({ preset: 'gemini', model: '', apiKey: 'key-one' });
  await addProvider({ preset: 'openrouter', model: 'some/vision-model', apiKey: 'key-two' });
  expect((await listProviders()).map((p) => p.keyLast4)).toEqual(['-one', '-two']);
  const calls: { url: string; auth: string; body: { messages: { content: { type: string; text?: string }[] }[] } }[] = [];
  const fetchFn = (async (url: string, init: RequestInit) => {
    calls.push({ url, auth: (init.headers as Record<string, string>).Authorization, body: JSON.parse(String(init.body)) });
    if (calls.length === 1) return new Response(JSON.stringify({ error: { message: 'busy' } }), { status: 503 });
    return Response.json({ choices: [{ message: { content: '{"total": 42000, "merchant": "Indomaret", "date": "2026-11-28", "category": "Groceries"}' } }] });
  }) as typeof fetch;
  const guess = await analyzeReceipt('data:image/jpeg;base64,AAAA', { currency: 'IDR', categories: CATS, today: TODAY }, fetchFn);
  expect(guess).toEqual({ amount: 42000, merchant: 'Indomaret', date: '2026-11-28', categoryId: 2 });
  expect(calls.map((c) => c.auth)).toEqual(['Bearer key-one', 'Bearer key-two']);
  expect(calls[0].url).toContain('generativelanguage.googleapis.com');
  const prompt = calls[1].body.messages[0].content[0].text!;
  expect(prompt).toContain('IDR');
  expect(prompt).toContain('"Groceries"');
  expect(calls[1].body.messages[0].content[1].type).toBe('image_url');
});

test('analyzeReceipt says when AI is not set up or every service is over its limit', async () => {
  const opts = { currency: 'USD', categories: CATS, today: TODAY };
  await expect(analyzeReceipt('data:image/jpeg;base64,AAAA', opts)).rejects.toMatchObject({ code: 'not-configured' });
  await addProvider({ preset: 'gemini', model: '', apiKey: 'k' });
  const limited = (async () => new Response('{}', { status: 429 })) as unknown as typeof fetch;
  await expect(analyzeReceipt('data:image/jpeg;base64,AAAA', opts, limited)).rejects.toBeInstanceOf(AiError);
  await expect(analyzeReceipt('data:image/jpeg;base64,AAAA', opts, limited)).rejects.toMatchObject({ code: 'rate-limited' });
});
