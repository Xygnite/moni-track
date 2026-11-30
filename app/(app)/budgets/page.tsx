import ActionForm from '@/components/ActionForm';
import { requireUser, userTimeZone } from '@/lib/session';
import { monthSummary, type CategoryKind, type CategorySpend } from '@/lib/finance';
import { pickMonth } from '@/lib/dates';
import { formatMoney, toInput } from '@/lib/money';
import { saveCategoryAction } from './actions';

function CategoryFields({ c, currency }: { c?: CategorySpend; currency: string }) {
  return (
    <>
      <div className="row bottom">
        <label className="field icon-field">
          Icon
          <input name="icon" defaultValue={c?.icon} maxLength={16} placeholder="🙂" />
        </label>
        <label className="field grow">
          Name
          <input name="name" defaultValue={c?.name} maxLength={40} required />
        </label>
      </div>
      {(!c || c.kind === 'expense') && (
        <label className="field">
          Monthly budget
          <input name="budget" inputMode="decimal" autoComplete="off" placeholder="No budget"
            defaultValue={c?.budget ? toInput(c.budget, currency) : ''} />
        </label>
      )}
    </>
  );
}

export default async function BudgetsPage() {
  const me = await requireUser();
  const month = pickMonth(undefined, await userTimeZone());
  const s = await monthSummary(me.id, month);
  const all = s.categories;
  const money = (n: number) => formatMoney(n, me.currency);
  const section = (kind: CategoryKind, title: string) => (
    <section className="panel" aria-labelledby={`${kind}-h`}>
      <div className="section-head">
        <h2 id={`${kind}-h`}>{title}</h2>
        {kind === 'expense' && s.budget > 0 && <span className="sum">{money(s.budget)} a month</span>}
      </div>
      {all.filter((c) => c.kind === kind).map((c) => (
        <details key={c.id} className="cat">
          <summary className="entry">
            <span className="entry-name">
              {c.icon} {c.name} {c.archived && <span className="tag tag-off">archived</span>}
            </span>
            <span className="muted small num">
              {kind === 'expense'
                ? `${money(0 - c.total)}${c.budget ? ` of ${money(c.budget)}` : ''}`
                : money(c.total)}
            </span>
          </summary>
          <ActionForm action={saveCategoryAction} submit="Save" quiet>
            <input type="hidden" name="id" value={c.id} />
            <input type="hidden" name="kind" value={c.kind} />
            <CategoryFields c={c} currency={me.currency} />
            <label className="check">
              <input type="checkbox" name="archived" defaultChecked={c.archived} /> Archived (hidden when adding)
            </label>
          </ActionForm>
        </details>
      ))}
    </section>
  );

  return (
    <>
      <div className="screen-head"><h1>Budgets</h1></div>
      <p className="muted lead intro">Give a category a monthly budget and Home shows what&apos;s left. This month&apos;s totals are shown beside each one. Tap one to edit it.</p>
      <div className="split wide-first">
        <div className="col">
          {section('expense', 'Spending')}
          {section('income', 'Income')}
        </div>
        <section className="panel pinned" aria-labelledby="new-cat-h">
          <h2 id="new-cat-h">New category</h2>
          <ActionForm action={saveCategoryAction} submit="Add category">
            <fieldset className="chips">
              <legend className="sr-only">Type</legend>
              <label className="chip"><input type="radio" name="kind" value="expense" defaultChecked /><span>Spending</span></label>
              <label className="chip"><input type="radio" name="kind" value="income" /><span>Income</span></label>
            </fieldset>
            <CategoryFields currency={me.currency} />
          </ActionForm>
        </section>
      </div>
    </>
  );
}
