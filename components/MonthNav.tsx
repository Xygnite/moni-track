import Link from 'next/link';
import { addMonths } from '@/lib/dates';

const Chevron = ({ flip = false }: { flip?: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
    <path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const monthName = (month: string) =>
  new Date(`${month}-01T00:00:00Z`).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });

/** "‹ November 2026 ›". `query` keeps other filters (e.g. "&accountId=2") when stepping months. */
export default function MonthNav({ month, path, query = '' }: { month: string; path: string; query?: string }) {
  return (
    <header className="dayhead">
      <Link href={`${path}?month=${addMonths(month, -1)}${query}`} className="daystep" aria-label="Previous month"><Chevron flip /></Link>
      <h1>{monthName(month)}</h1>
      <Link href={`${path}?month=${addMonths(month, 1)}${query}`} className="daystep" aria-label="Next month"><Chevron /></Link>
    </header>
  );
}
