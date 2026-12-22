import { BRANCHES } from '../../data/branches'
import { isOverdue } from '../../utils/format'

export default function BranchLoad({ orders, now, selected }) {
  const rows = BRANCHES.filter((b) => b !== 'All').map((name) => {
    const active = orders.filter((o) => o.branch === name && o.stage !== 'delivered')
    return {
      name,
      active: active.length,
      overdue: active.filter((o) => isOverdue(o, now)).length,
    }
  })
  const cap = Math.max(5, ...rows.map((r) => r.active))

  return (
    <ul className="space-y-4">
      {rows.map((r) => (
        <li key={r.name}>
          <div className="flex items-center justify-between gap-2 text-sm">
            <span className={`truncate ${selected === r.name ? 'font-semibold' : 'text-muted'}`}>
              {r.name}
            </span>
            <span className="shrink-0 text-xs text-muted">
              <span className="text-sm font-semibold text-ink">{r.active}</span> active
              {r.overdue > 0 && <span className="ml-2 font-semibold text-danger">{r.overdue} overdue</span>}
            </span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
            <div
              className="h-full rounded-full bg-brand transition-all duration-500"
              style={{ width: `${(r.active / cap) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  )
}