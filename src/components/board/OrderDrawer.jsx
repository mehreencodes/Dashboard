import { useEffect } from 'react'
import { X, Phone, MessageCircle, Flame, ArrowRight } from 'lucide-react'
import { STAGES } from '../../data/stages'
import { money, dueInfo } from '../../utils/format'
import { waLink } from '../../utils/customers'

const toneText = { danger: 'text-danger', warn: 'text-warn', ok: 'text-ok', muted: 'text-ink' }

const fmt = (iso) =>
  new Date(iso).toLocaleString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })

function Row({ label, children }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3 text-sm">
      <span className="shrink-0 text-muted">{label}</span>
      <span className="min-w-0 text-right font-medium">{children}</span>
    </div>
  )
}

export default function OrderDrawer({ order, onClose, onMove }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  const stage = STAGES.find((s) => s.key === order.stage)
  const due = dueInfo(order.dueAt, order.stage)
  const phone = order.phone?.replace(/\s/g, '')

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={`Order ${order.id}`}>
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="animate-fade absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      <div className="animate-sheet fixed inset-x-0 bottom-0 flex max-h-[92dvh] flex-col rounded-t-2xl border border-line bg-surface shadow-2xl shadow-black/50 lg:inset-y-0 lg:left-auto lg:right-0 lg:max-h-none lg:w-[26rem] lg:rounded-none lg:rounded-l-2xl lg:border-y-0 lg:border-r-0">
        {/* Header */}
        <div className="shrink-0 border-b border-line px-5 pb-4 pt-2 lg:pt-4">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-line lg:hidden" />
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="truncate text-lg font-semibold leading-tight">{order.customer}</h2>
              <p className="mt-1 flex items-center gap-2 text-xs text-muted">
                <span>{order.id.replace('ORD-', 'Order #')}</span>
                {order.urgent && (
                  <span className="flex items-center gap-1 font-semibold text-danger">
                    <Flame size={12} /> Urgent
                  </span>
                )}
              </p>
            </div>
            <button
              onClick={onClose}
              aria-label="Close"
              className="grid size-9 shrink-0 place-items-center rounded-lg border border-line text-muted transition hover:text-ink"
            >
              <X size={18} />
            </button>
          </div>

          {phone && (
            <div className="mt-4 grid grid-cols-2 gap-2">
              <a
                href={`tel:${phone}`}
                className="flex items-center justify-center gap-2 rounded-lg border border-line bg-card py-2.5 text-sm font-semibold transition hover:border-brand/60"
              >
                <Phone size={16} /> Call
              </a>
              <a
                href={waLink(order.phone)}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg bg-ok/15 py-2.5 text-sm font-semibold text-ok transition hover:bg-ok/25"
              >
                <MessageCircle size={16} /> WhatsApp
              </a>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain p-5">
          <div>
            <p className="mb-2 text-xs font-semibold text-muted">Stage</p>
            <div className="flex flex-wrap gap-2">
              {STAGES.map((s) => (
                <button
                  key={s.key}
                  onClick={() => onMove(order.id, s.key)}
                  aria-pressed={order.stage === s.key}
                  className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition ${
                    order.stage === s.key
                      ? 'border-brand/60 bg-brand/15 text-ink'
                      : 'border-line bg-card text-muted hover:text-ink'
                  }`}
                >
                  <span className={`size-2 rounded-full ${s.dot}`} />
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-line rounded-xl border border-line bg-card px-4">
            <Row label="Deadline">
              <span className="block">{fmt(order.dueAt)}</span>
              <span className={`block text-xs ${toneText[due.tone]}`}>{due.text}</span>
            </Row>
            <Row label="Branch">{order.branch}</Row>
            <Row label="Source">{order.type}</Row>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold text-muted">Items</p>
            <ul className="divide-y divide-line rounded-xl border border-line bg-card px-4">
              {order.items.map((it, i) => (
                <li key={i} className="flex items-start gap-3 py-3 text-sm">
                  <span className="w-8 shrink-0 font-semibold text-muted">{it.qty}×</span>
                  <span className="min-w-0">{it.name}</span>
                </li>
              ))}
            </ul>
          </div>

          {order.note && (
            <div>
              <p className="mb-2 text-xs font-semibold text-muted">Note</p>
              <p className="rounded-xl border border-line bg-card p-4 text-sm italic">“{order.note}”</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="shrink-0 border-t border-line p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <div className="flex items-center gap-3">
            <div className="min-w-0">
              <p className="text-xs text-muted">Total</p>
              <p className="truncate text-xl font-semibold">{money(order.total)}</p>
            </div>
            {stage.next ? (
              <button
                onClick={() => onMove(order.id, stage.next)}
                className="ml-auto flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 active:scale-95"
              >
                {stage.action} <ArrowRight size={16} />
              </button>
            ) : (
              <span className="ml-auto rounded-lg bg-ok/15 px-4 py-2.5 text-sm font-semibold text-ok">
                Delivered
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}