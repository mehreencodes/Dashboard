import { useEffect } from 'react'
import { X, Phone, MessageCircle } from 'lucide-react'
import { STAGES } from '../../data/stages'
import { money } from '../../utils/format'
import { waLink, ago } from '../../utils/customers'
import Avatar from './Avatar'
import Tags from './Tags'

const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

export default function CustomerDrawer({ customer, onClose, now }) {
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

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={customer.name}>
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
            <div className="flex min-w-0 items-center gap-3">
              <Avatar name={customer.name} size="size-12" text="text-base" />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="truncate text-lg font-semibold leading-tight">{customer.name}</h2>
                  <Tags customer={customer} />
                </div>
                <p className="mt-0.5 truncate text-xs text-muted">{customer.phone || 'No phone saved'}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              aria-label="Close"
              className="grid size-9 shrink-0 place-items-center rounded-lg border border-line text-muted transition hover:text-ink"
            >
              <X size={18} />
            </button>
          </div>

          {customer.phone && (
            <div className="mt-4 grid grid-cols-2 gap-2">
              <a
                href={`tel:${customer.phone.replace(/\s/g, '')}`}
                className="flex items-center justify-center gap-2 rounded-lg border border-line bg-card py-2.5 text-sm font-semibold transition hover:border-brand/60"
              >
                <Phone size={16} /> Call
              </a>
              <a
                href={waLink(customer.phone)}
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
        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
          <div className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line text-center">
            <div className="bg-card p-3">
              <p className="text-lg font-semibold">{customer.count}</p>
              <p className="text-[11px] text-muted">Orders</p>
            </div>
            <div className="bg-card p-3">
              <p className="truncate text-lg font-semibold">{money(customer.spend)}</p>
              <p className="text-[11px] text-muted">Total spent</p>
            </div>
            <div className="bg-card p-3">
              <p className="truncate text-lg font-semibold">{money(customer.avg)}</p>
              <p className="text-[11px] text-muted">Avg order</p>
            </div>
          </div>

          <dl className="divide-y divide-line rounded-xl border border-line bg-card px-4 text-sm">
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-muted">Favourite item</dt>
              <dd className="min-w-0 truncate font-medium">{customer.favItem}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-muted">Usual branch</dt>
              <dd className="font-medium">{customer.favBranch}</dd>
            </div>
          </dl>

          <div>
            <h3 className="mb-3 text-sm font-semibold">Order history</h3>
            <ul className="space-y-2.5">
              {customer.orders.map((o) => {
                const stage = STAGES.find((s) => s.key === o.stage)
                return (
                  <li key={o.id} className="rounded-xl border border-line bg-card p-3.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-muted">
                      <span>
                        {fmtDate(o.dueAt)} · {ago(o.dueAt, now)}
                      </span>
                      <span className={`flex items-center gap-1.5 font-semibold ${stage.text}`}>
                        <span className={`size-2 rounded-full ${stage.dot}`} />
                        {stage.label}
                      </span>
                    </div>
                    <p className="mt-2 text-sm">{o.items.map((x) => `${x.qty}× ${x.name}`).join(', ')}</p>
                    <p className="mt-1.5 flex items-center justify-between text-xs text-muted">
                      <span>
                        {o.branch} · {o.type}
                      </span>
                      <span className="text-sm font-semibold text-ink">{money(o.total)}</span>
                    </p>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}