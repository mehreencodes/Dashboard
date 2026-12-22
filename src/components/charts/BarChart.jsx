import { useState } from 'react'

export default function BarChart({ data, unit = 'orders' }) {
  const max = Math.max(...data.map((d) => d.value), 1)
  const peak = data.findIndex((d) => d.value === Math.max(...data.map((x) => x.value)))
  const [sel, setSel] = useState(null)
  const idx = sel ?? peak
  const cur = data[idx]

  return (
    <div>
      <p className="text-sm text-muted">
        <span className="text-2xl font-semibold text-ink">{cur.value}</span> {unit}
        <span className="mx-2">·</span>
        <span className="font-medium text-ink">{cur.full ?? cur.label}</span>
      </p>

      <div className="mt-4 flex h-40 gap-2">
        {data.map((d, i) => (
          <button
            key={d.label}
            onClick={() => setSel(i)}
            onMouseEnter={() => setSel(i)}
            aria-label={`${d.full ?? d.label}: ${d.value} ${unit}`}
            className="flex h-full min-w-0 flex-1 flex-col items-center gap-2"
          >
            <div className="flex min-h-0 w-full flex-1 items-end overflow-hidden rounded-md bg-line/40">
              <div
                className={`w-full rounded-md transition-all duration-300 ${
                  i === idx ? 'bg-brand' : 'bg-brand/40'
                }`}
                style={{ height: `${(d.value / max) * 100}%` }}
              />
            </div>
            <span className={`text-[11px] ${i === idx ? 'font-semibold text-ink' : 'text-muted'}`}>
              {d.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}