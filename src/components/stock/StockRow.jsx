import { useState } from 'react'
import { X, Check } from 'lucide-react'
import { stockStatus, STATUS } from '../../utils/stock'

export default function StockRow({ item, onRestock }) {
  const [open, setOpen] = useState(false)
  const [custom, setCustom] = useState('')

  const status = stockStatus(item)
  const st = STATUS[status]
  const pct = item.max ? Math.min(100, Math.round((item.qty / item.max) * 100)) : 0
  const minPct = item.max ? Math.min(100, Math.round((item.min / item.max) * 100)) : 0
  const quick = [item.step, item.step * 2, item.step * 5]
  const bar = status === 'ok' ? 'bg-brand' : st.bar

  const add = (amount) => {
    const n = Number(amount)
    if (!n || n <= 0) return
    onRestock(item, n)
    setCustom('')
    setOpen(false)
  }

  return (
    <li>
      <div className="grid gap-x-5 gap-y-3 px-4 py-3.5 sm:grid-cols-[14rem_minmax(0,1fr)_auto] sm:items-center">
        {/* Name */}
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{item.name}</p>
          <p className="truncate text-xs text-muted">
            {item.category} · {item.branch}
          </p>
        </div>

        {/* Level */}
        <div className="min-w-0">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-sm">
              <span className="text-lg font-semibold">{item.qty}</span>
              <span className="ml-1 text-muted">{item.unit}</span>
            </p>
            <p className="text-xs text-muted">Min {item.min}</p>
          </div>
          <div className="relative mt-1.5 h-1.5 rounded-full bg-line">
            <div
              className={`h-full rounded-full transition-all duration-500 ${bar}`}
              style={{ width: `${pct}%` }}
            />
            <span
              className="absolute -top-0.5 h-2.5 w-0.5 rounded bg-ink/40"
              style={{ left: `${minPct}%` }}
              title="Minimum level"
            />
          </div>
        </div>

        {/* Status + action */}
        <div className="flex items-center gap-3 sm:justify-end">
          {status !== 'ok' && (
            <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${st.badge}`}>
              {st.label}
            </span>
          )}
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className={`ml-auto rounded-lg px-3.5 py-2 text-xs font-semibold transition active:scale-95 sm:ml-0 ${
              status === 'ok'
                ? 'border border-line text-muted hover:text-ink'
                : 'bg-brand text-white hover:opacity-90'
            }`}
          >
            Restock
          </button>
        </div>
      </div>

      {open && (
        <div className="animate-pop border-t border-line bg-bg px-4 py-3.5">
          <p className="mb-2.5 text-xs font-semibold text-muted">
            Add stock ({item.unit}) to {item.name}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {quick.map((q) => (
              <button
                key={q}
                onClick={() => add(q)}
                className="rounded-lg border border-line bg-card px-3.5 py-2 text-sm font-semibold transition hover:border-brand/60 active:scale-95"
              >
                +{q}
              </button>
            ))}
            <input
              type="number"
              min="1"
              inputMode="decimal"
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && add(custom)}
              placeholder="Custom"
              aria-label="Custom amount"
              className="w-28 min-w-0 flex-1 rounded-lg border border-line bg-card px-3 py-2 text-base text-ink outline-none placeholder:text-muted/70 focus:border-brand/70 sm:flex-none sm:text-sm"
            />
            <button
              onClick={() => add(custom)}
              disabled={!custom}
              aria-label="Add"
              className="grid size-9 place-items-center rounded-lg bg-brand text-white transition active:scale-95 disabled:opacity-40"
            >
              <Check size={17} />
            </button>
            <button
              onClick={() => setOpen(false)}
              aria-label="Cancel"
              className="grid size-9 place-items-center rounded-lg text-muted transition hover:text-ink"
            >
              <X size={17} />
            </button>
          </div>
        </div>
      )}
    </li>
  )
}