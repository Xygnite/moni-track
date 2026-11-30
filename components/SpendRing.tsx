/** How much of the month's budget is used. The figure in the middle is what's left (or how far over). */
export default function SpendRing({ spent, budget, figure, label }: { spent: number; budget: number; figure: string; label: string }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const pct = budget > 0 ? Math.min(spent / budget, 1) : 0;
  const over = budget > 0 && spent > budget;
  return (
    <svg width="160" height="160" viewBox="0 0 150 150" role="img" aria-label={`${figure} ${label}`}>
      <circle cx="75" cy="75" r={r} strokeWidth="14" fill="none" style={{ stroke: 'var(--soft)' }} />
      {pct > 0 && <circle
        cx="75" cy="75" r={r} strokeWidth="14" fill="none" strokeLinecap="round"
        strokeDasharray={`${c * pct} ${c}`} transform="rotate(-90 75 75)"
        style={{ stroke: over ? 'var(--danger)' : 'var(--primary)', transition: 'stroke-dasharray .4s' }}
      />}
      <text x="75" y="74" textAnchor="middle" fontSize={figure.length > 9 ? 15 : 20} fontWeight="800" fill="currentColor">{figure}</text>
      <text x="75" y="94" textAnchor="middle" fontSize="12" fontWeight="700" style={{ fill: 'var(--muted)' }}>{label}</text>
    </svg>
  );
}
