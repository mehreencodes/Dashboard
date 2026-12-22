import { money } from '../../utils/format'

export default function BranchCard({ row, isTop, selected }) {
  const { name, color, orders, revenue, avg, active, overdue, alerts } = row

  const cells = [
    { label: 'Active', value: active },
    { label: 'Overdue', value: overdue, tone: overdue ? 'text-danger' : '' },
    { label: 'Low stock', value: alerts, tone: alerts ? 'text-warn' : '' },
  ]

  return (
    <article
      className={`rounded-xl border bg-card p-4 transition sm:p-5 ${
        selected ? 'border-brand/60' : 'border-line'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="flex min-w-0 items-center gap-2 text-sm font-semibold">
          <span className="size-2.5 shrink-0 rounded-full" style={{ background: color }} />
          <span className="truncate">{name}</span>
        </h3>
        {isTop && (
          <span className="shrink-0 rounded-full bg-brand/15 px-2 py-0.5 text-[11px] font-semibold text-brand">
            Top
          </span>
        )}
      </div>

      <p className="mt-3 truncate text-2xl font-semibold">{money(revenue)}</p>
      <p className="text-xs text-muted">
        {orders} order{orders === 1 ? '' : 's'} · avg {money(avg)}
      </p>

      <dl className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-line bg-line text-center">
        {cells.map((c) => (
          <div key={c.label} className="bg-bg px-1 py-2.5">
            <dd className={`text-base font-semibold ${c.tone ?? ''}`}>{c.value}</dd>
            <dt className="text-[11px] text-muted">{c.label}</dt>
          </div>
        ))}
      </dl>
    </article>
  )
}