import { NextResponse } from 'next/server';
import { currentUser, userTimeZone } from '@/lib/session';
import { AiError, analyzeReceipt } from '@/lib/ai';
import { listCategories } from '@/lib/finance';
import { todayIn } from '@/lib/dates';
import { toInput } from '@/lib/money';

// Several AI services may be tried in turn (25 s each), so allow longer than the default.
export const maxDuration = 90;

const MAX_CHARS = 4 * 1024 * 1024;
const STATUS = { 'not-configured': 409, 'rate-limited': 429, failed: 502 } as const;

/** Reads a receipt photo into a draft expense. Nothing is saved: the person checks it in the add form. */
export async function POST(req: Request) {
  const me = await currentUser();
  if (!me) return NextResponse.json({ error: 'Please log in again' }, { status: 401 });
  const body = await req.json().catch(() => null);
  const image = body?.image;
  if (typeof image !== 'string' || !image.startsWith('data:image/jpeg;base64,') || image.length > MAX_CHARS) {
    return NextResponse.json({ error: 'Please send a JPEG photo under 4 MB' }, { status: 400 });
  }
  const categories = (await listCategories(me.id)).filter((c) => c.kind === 'expense' && !c.archived);
  try {
    const guess = await analyzeReceipt(image, { currency: me.currency, categories, today: todayIn(await userTimeZone()) });
    return NextResponse.json({ ...guess, amount: guess.amount ? toInput(guess.amount, me.currency) : '' });
  } catch (e) {
    if (e instanceof AiError) return NextResponse.json({ error: e.message }, { status: STATUS[e.code] });
    throw e;
  }
}
