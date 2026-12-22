import { Flame, ArrowRight } from 'lucide-react'
import { STAGES } from '../../data/stages'
import { money, dueInfo } from '../../utils/format'

const toneText = { danger: 'text-danger', warn: 'text-warn', ok: 'text-ok', muted: 'text-muted' }

export default function OrderCard({ order, onAdvance, overlay = false }) {
  const stage = STAGES.find((s) => s.key === order.stage)
  const due = dueInfo(order.dueAt, order.stage)
  const first = order.items[0]
  const more = order.items.length - 1

  return (
    <article
      className={`rounded-xl border bg-card p-3.5 transition ${
        due.tone === 'danger' ? 'border-danger/40' : 'border-line'
      } ${
        overlay
          ? 'rotate-1 shadow-2xl shadow-black/50 ring-1 ring-brand/60'
          : 'hover:border-brand/40'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="min-w-0 truncate text-sm font-semibold">{order.customer}</h3>
        <span className="shrink-0 text-xs text-muted">{order.id.replace('ORD-', '#')}</span>
      </div>

      <p className="mt-1 truncate text-sm text-muted">
        {first ? `${first.qty}× ${first.name}` : 'No items'}
        {more > 0 && <span className="text-muted/70"> +{more} more</span>}
      </p>

      <div className="mt-3 flex items-center justify-between gap-2">
        <p className={`flex min-w-0 items-center gap-1.5 text-xs font-semibold ${toneText[due.tone]}`}>
          {order.urgent && (
            <>
              <Flame size={13} className="shrink-0 text-danger" aria-hidden="true" />
              <span className="sr-only">Urgent.</span>
            </>
          )}
          <span className="truncate">{due.text}</span>
        </p>
        <p className="shrink-0 text-sm font-semibold">{money(order.total)}</p>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-3">
        <span className="min-w-0 truncate text-xs text-muted">{order.branch}</span>

        {stage.next && !overlay && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              onAdvance(order)
            }}
            className="flex shrink-0 items-center gap-1 rounded-lg bg-brand/15 px-2.5 py-1.5 text-xs font-semibold text-brand transition hover:bg-brand hover:text-white active:scale-95"
          >
            {stage.action}
            <ArrowRight size={13} />
          </button>
        )}
      </div>
    </article>
  )
}