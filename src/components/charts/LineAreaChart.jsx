import { useId, useRef, useState } from 'react'
import { smoothPath } from '../../utils/charts'

const TOP = 6
const BOTTOM = 94

export default function LineAreaChart({ labels, series, height = 200 }) {
  const uid = useId().replace(/:/g, '')
  const ref = useRef(null)
  const n = labels.length
  const [sel, setSel] = useState(null)

  const peak = series[0].values.indexOf(Math.max(...series[0].values))
  const active = sel ?? peak

  const maxVal = Math.max(0, ...series.flatMap((s) => s.values))
  const max = Math.max(4, Math.ceil(maxVal / 4) * 4)
  const ticks = [0, max / 2, max]

  const yOf = (v) => BOTTOM - (v / max) * (BOTTOM - TOP)
  const xOf = (i) => (i / (n - 1)) * 100

  const lines = series.map((s) => {
    const d = smoothPath(s.values.map((v, i) => ({ x: xOf(i), y: yOf(v) })))
    return { ...s, d, area: `${d} L100,${BOTTOM} L0,${BOTTOM} Z` }
  })

  const pick = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const ratio = (e.clientX - rect.left) / rect.width
    setSel(Math.min(n - 1, Math.max(0, Math.round(ratio * (n - 1)))))
  }

  return (
    <div>
      <p className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
        <span className="font-semibold">{labels[active]}</span>
        {series.map((s) => (
          <span key={s.name} className="flex items-center gap-1.5 text-muted">
            <span className="size-2 rounded-full" style={{ background: s.color }} />
            {s.name}
            <span className="font-semibold text-ink">{s.values[active]}</span>
          </span>
        ))}
      </p>

      <div className="flex gap-2">
        <div className="relative w-5 shrink-0 text-[10px] text-muted" style={{ height }}>
          {ticks.map((t) => (
            <span key={t} className="absolute right-0 -translate-y-1/2" style={{ top: `${yOf(t)}%` }}>
              {Math.round(t)}
            </span>
          ))}
        </div>

        <div className="min-w-0 flex-1">
          <div
            ref={ref}
            className="relative touch-pan-y select-none"
            style={{ height }}
            onPointerDown={pick}
            onPointerMove={pick}
          >
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                {lines.map((s, i) => (
                  <linearGradient key={i} id={`la-${uid}-${i}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" style={{ stopColor: s.color, stopOpacity: 0.28 }} />
                    <stop offset="100%" style={{ stopColor: s.color, stopOpacity: 0 }} />
                  </linearGradient>
                ))}
              </defs>

              {ticks.map((t) => (
                <line
                  key={t}
                  x1="0"
                  x2="100"
                  y1={yOf(t)}
                  y2={yOf(t)}
                  strokeDasharray="3 4"
                  vectorEffect="non-scaling-stroke"
                  style={{ stroke: 'var(--color-line)' }}
                />
              ))}

              {lines.map(
                (s, i) => s.area !== false && <path key={`a${i}`} d={s.area} fill={`url(#la-${uid}-${i})`} />
              )}
              {lines.map((s) => (
                <path
                  key={s.name}
                  d={s.d}
                  fill="none"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={s.dashed ? '5 5' : undefined}
                  vectorEffect="non-scaling-stroke"
                  style={{ stroke: s.color }}
                />
              ))}
            </svg>

            <div
              className="pointer-events-none absolute inset-y-0 w-px bg-line"
              style={{ left: `${xOf(active)}%` }}
            />
            {series.map((s) => (
              <span
                key={s.name}
                className="pointer-events-none absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card"
                style={{
                  left: `${xOf(active)}%`,
                  top: `${yOf(s.values[active])}%`,
                  background: s.color,
                }}
              />
            ))}
          </div>

          <div className="mt-2 flex justify-between text-[10px] text-muted">
            {labels.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}