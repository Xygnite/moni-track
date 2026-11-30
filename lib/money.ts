// Safe for the browser. Amounts are integers in the currency's minor units (cents); never floats.

/** Currencies offered at setup, each shown in the number style of the place that uses it. */
const LOCALES: Record<string, string> = {
  USD: 'en-US', EUR: 'en-IE', GBP: 'en-GB', IDR: 'id-ID', SGD: 'en-SG', MYR: 'ms-MY', PHP: 'en-PH', THB: 'th-TH',
  VND: 'vi-VN', JPY: 'ja-JP', KRW: 'ko-KR', CNY: 'zh-CN', INR: 'en-IN', AUD: 'en-AU', CAD: 'en-CA',
};
export const CURRENCIES = Object.keys(LOCALES);
export const isCurrency = (c: unknown): c is string => typeof c === 'string' && c in LOCALES;

/** Digits after the decimal point: 2 for USD, 0 for JPY. */
export function minorDigits(currency: string): number {
  return new Intl.NumberFormat('en', { style: 'currency', currency }).resolvedOptions().maximumFractionDigits ?? 2;
}

/**
 * Parses what a person typed ("12.50", "12,50", "1,234.5", "Rp 12.000") into positive minor units,
 * without going through floats. Returns null when it isn't a positive amount.
 */
export function parseAmount(input: unknown, currency: string): number | null {
  const digits = minorDigits(currency);
  const s = String(input ?? '').replace(/[^\d.,]/g, '');
  const lastSep = Math.max(s.lastIndexOf('.'), s.lastIndexOf(','));
  const fracLen = lastSep >= 0 ? s.length - lastSep - 1 : 0;
  // The last separator is the decimal point when 1..digits digits follow it; every other one groups thousands.
  const isDecimal = lastSep >= 0 && fracLen >= 1 && fracLen <= digits;
  const whole = (isDecimal ? s.slice(0, lastSep) : s).replace(/[.,]/g, '');
  const frac = isDecimal ? s.slice(lastSep + 1) : '';
  const all = whole + frac.padEnd(digits, '0');
  if (!/^\d+$/.test(all) || all.replace(/^0+/, '').length > 15) return null; // 15 digits stay exact in JS
  const n = Number(all);
  return n > 0 ? n : null;
}

/** Minor units to a value for an <input>, e.g. 1250 USD -> "12.50". */
export function toInput(minor: number, currency: string): string {
  const digits = minorDigits(currency);
  const s = String(Math.abs(minor)).padStart(digits + 1, '0');
  return digits ? `${s.slice(0, -digits)}.${s.slice(-digits)}` : s;
}

/** Minor units to display text, e.g. 1250 USD -> "$12.50", 1200 USD -> "$12". */
export function formatMoney(minor: number, currency: string, opts: { sign?: boolean } = {}): string {
  return new Intl.NumberFormat(LOCALES[currency] ?? 'en-US', {
    style: 'currency', currency, trailingZeroDisplay: 'stripIfInteger', signDisplay: opts.sign ? 'exceptZero' : 'auto',
  } as Intl.NumberFormatOptions).format(minor / 10 ** minorDigits(currency));
}
