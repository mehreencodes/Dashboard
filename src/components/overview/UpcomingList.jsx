import { STAGES } from '../../data/stages'
import { dueInfo, money } from '../../utils/format'

const toneText = { danger: 'text-danger', warn: 'text-warn', ok: 'text-ok', muted: 'text-muted' }

export default function UpcomingList({ orders, now, onNew }) {
  if (!orders.length) {
    return (
      <div className="py-10 text-center">
        <p className="text-sm font-medium">No active orders</p>
        <p className="mt-1 text-xs text-muted">New orders will show up here with their deadlines.</p>
        <button
          onClick={onNew}
          className="mt-4 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
        >
          New order
        </button>
      </div>
    )
  }

  return (
    <ul className="divide-y divide-line">
      {orders.map((o) => {
        const stage = STAGES.find((s) => s.key === o.stage)
        const due = dueInfo(o.dueAt, o.stage, now)
        return (
          <li key={o.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
            <span className={`size-2.5 shrink-0 rounded-full ${stage.dot}`} title={stage.label} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{o.customer}</p>
              <p className="truncate text-xs text-muted">
                {o.branch} · {stage.label} · {money(o.total)}
              </p>
            </div>
            <span className={`shrink-0 text-xs font-semibold ${toneText[due.tone]}`}>{due.text}</span>
          </li>
        )
      })}
    </ul>
  )
}