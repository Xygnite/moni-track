import { getAiConfigs, type AiConfig } from './ai-settings';
import { isIsoDate } from './dates';
import { minorDigits } from './money';

export class AiError extends Error {
  constructor(public code: 'not-configured' | 'rate-limited' | 'failed', message: string) {
    super(message);
  }
}

/** What a receipt photo gave: anything it couldn't read is null, and the person fills it in. */
export type ReceiptGuess = { amount: number | null; merchant: string; date: string | null; categoryId: number | null };

const receiptPrompt = (currency: string, categories: string[]) =>
  'This is a photo of a receipt or bill. Read the final total the customer paid (after tax and discounts), ' +
  'the shop or merchant name, and the purchase date. Then pick the best category for it from this list: ' +
  `${JSON.stringify(categories)}. The amount is in ${currency}. ` +
  'Reply with JSON only, no other text: {"total":number,"merchant":string,"date":"YYYY-MM-DD","category":string} ' +
  'with total as a plain number in whole currency units (e.g. 12.5 or 125000, no symbols or thousands separators). ' +
  'Use null for anything you cannot read. If it is not a receipt, reply {"total":null}.';

/** The JSON in a model's reply, tolerating code fences and text around it; undefined when there is none. */
function extractJson(text: string): unknown {
  const cleaned = text.replace(/```(?:json)?/gi, '').trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.search(/[[{]/);
    const end = Math.max(cleaned.lastIndexOf(']'), cleaned.lastIndexOf('}'));
    if (start < 0 || end <= start) return undefined;
    try {
      return JSON.parse(cleaned.slice(start, end + 1));
    } catch {
      return undefined;
    }
  }
}

/**
 * Turns the model's reply into a draft, held to the same rules as typed input.
 * The total goes through toFixed, so 12.5 USD becomes 1250 cents without float drift.
 */
export function parseReceipt(text: string, currency: string, categories: { id: number; name: string }[], today: string): ReceiptGuess {
  const data = (extractJson(text) ?? {}) as Record<string, unknown>;
  const total = typeof data.total === 'number' ? data.total : typeof data.total === 'string' ? Number(data.total.replace(/[^\d.]/g, '')) : NaN;
  const minor = Number.isFinite(total) && total > 0 && total < 1e13 ? Number(total.toFixed(minorDigits(currency)).replace('.', '')) : null;
  const wanted = typeof data.category === 'string' ? data.category.trim().toLowerCase() : '';
  const date = isIsoDate(data.date) && data.date <= today ? data.date : null; // a misread year can land in the future
  return {
    amount: minor && minor > 0 ? minor : null,
    merchant: typeof data.merchant === 'string' ? data.merchant.trim().slice(0, 200) : '',
    date,
    categoryId: categories.find((c) => c.name.toLowerCase() === wanted)?.id ?? null,
  };
}

/** One request to one service. Throws { status, message } on any failure so the caller can try the next one. */
async function callOne(cfg: AiConfig, content: unknown, fetchFn: typeof fetch, maxTokens?: number): Promise<string> {
  let res: Response;
  try {
    res = await fetchFn(`${cfg.baseUrl}chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.apiKey}` },
      body: JSON.stringify({ model: cfg.model, messages: [{ role: 'user', content }], max_tokens: maxTokens }),
      signal: AbortSignal.timeout(25_000),
    });
  } catch (e) {
    throw { status: 0, message: (e as Error).name === 'TimeoutError' ? 'timed out' : 'no connection' };
  }
  if (!res.ok) {
    const detail = await res.json().then((j) => j?.error?.message ?? j?.[0]?.error?.message, () => undefined);
    throw { status: res.status, message: `${res.status}${detail ? ` (${String(detail).slice(0, 120)})` : ''}` };
  }
  const json = await res.json().catch(() => null);
  return String(json?.choices?.[0]?.message?.content ?? '');
}

/** Tries each service in the admin's order and returns the first answer. Any failure moves on to the next. */
async function chat(content: unknown, fetchFn: typeof fetch): Promise<string> {
  const configs = await getAiConfigs();
  if (configs.length === 0) throw new AiError('not-configured', 'AI is not set up yet.');
  const failures: { name: string; status: number; message: string }[] = [];
  for (const cfg of configs) {
    try {
      return await callOne(cfg, content, fetchFn);
    } catch (e) {
      const f = e as { status: number; message: string };
      failures.push({ name: cfg.name, status: f.status, message: f.message });
    }
  }
  const summary = failures.map((f) => `${f.name}: ${f.message}`).join('; ');
  if (failures.every((f) => f.status === 429)) throw new AiError('rate-limited', `Every AI service hit its limit. ${summary}`);
  throw new AiError('failed', `No AI service answered. ${summary}`);
}

export async function analyzeReceipt(
  imageDataUrl: string,
  opts: { currency: string; categories: { id: number; name: string }[]; today: string },
  fetchFn: typeof fetch = fetch,
): Promise<ReceiptGuess> {
  const text = await chat(
    [
      { type: 'text', text: receiptPrompt(opts.currency, opts.categories.map((c) => c.name)) },
      { type: 'image_url', image_url: { url: imageDataUrl } },
    ],
    fetchFn,
  );
  return parseReceipt(text, opts.currency, opts.categories, opts.today);
}

/** Checks a single service (no fallback), for the admin page's Test button. */
export async function testAi(providerId: number, fetchFn: typeof fetch = fetch): Promise<{ ok: boolean; message: string }> {
  const cfg = (await getAiConfigs()).find((c) => c.id === providerId);
  if (!cfg) return { ok: false, message: "That service isn't saved, or its key can't be read." };
  try {
    await callOne(cfg, 'Reply with the single word: ok', fetchFn, 5);
    return { ok: true, message: 'Connected! The AI replied.' };
  } catch (e) {
    return { ok: false, message: `${cfg.name} said ${(e as { message: string }).message}` };
  }
}
