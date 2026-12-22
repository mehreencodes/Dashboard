import { Link } from 'react-router-dom'
import { CheckCircle2, ChevronRight } from 'lucide-react'

const tones = {
  danger: 'bg-danger/15 text-danger',
  warn: 'bg-warn/15 text-warn',
  brand: 'bg-brand/15 text-brand',
}

export default function AttentionCard({ items }) {
  if (!items.length) {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-line bg-card p-4">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-ok/15 text-ok">
          <CheckCircle2 size={18} />
        </span>
        <div>
          <p className="text-sm font-semibold">All clear</p>
          <p className="text-xs text-muted">Nothing needs your attention right now.</p>
        </div>
      </div>
    )
  }

  return (
    <section className="overflow-hidden rounded-xl border border-line bg-card">
      <h2 className="border-b border-line px-4 py-3 text-sm font-semibold">Needs attention</h2>
      <ul className="divide-y divide-line">
        {items.map((i) => {
          const Icon = i.icon
          return (
            <li key={i.key}>
              <Link
                to={i.to}
                className="flex items-center gap-3 px-4 py-3 transition hover:bg-bg/60"
              >
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-lg ${tones[i.tone]}`}
                >
                  <Icon size={17} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{i.text}</span>
                  {i.hint && <span className="block truncate text-xs text-muted">{i.hint}</span>}
                </span>
                <ChevronRight size={16} className="shrink-0 text-muted" />
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}