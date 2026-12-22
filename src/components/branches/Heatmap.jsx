import { Fragment, useMemo, useState } from 'react'
import { DAYS, SLOT_SHORT, SLOT_LABELS, peakOf, dayTotals } from '../../data/heatmap'

export default function Heatmap({ matrix }) {
  const total = useMemo(() => matrix.flat().reduce((a, b) => a + b, 0), [matrix])
  const peak = useMemo(() => peakOf(matrix), [matrix])
  const totals = useMemo(() => dayTotals(matrix), [matrix])
  const [sel, setSel] = useState(null)

  if (total < 5 || !peak) {
    return (
      <p className="py-14 text-center text-sm text-muted">
        Not enough orders yet to show busy hours. This fills in as orders come in.
      </p>
    )
  }

  const active = sel ?? peak
  const max = peak.v
  const value = matrix[active.d][active.s]

  const busiest = totals.indexOf(Math.max(...totals))
  const quietest = totals.indexOf(Math.min(...totals))

  const shade = (v) =>
    v === 0
      ? 'color-mix(in srgb, var(--color-line) 60%, transparent)'
      : `color-mix(in srgb, var(--color-brand) ${Math.round(22 + (v / max) * 68)}%, var(--color-line))`

  return (
    <div>
      <p className="mb-4 text-sm text-muted">
        <span className="font-medium text-ink">
          {DAYS[active.d]} · {SLOT_LABELS[active.s]}
        </span>
        <span className="mx-2">→</span>
        <span className="text-xl font-semibold text-ink">{value}</span> order{value === 1 ? '' : 's'}
      </p>

      <div
        className="grid items-center gap-1 sm:gap-1.5"
        style={{ gridTemplateColumns: '2.25rem repeat(7, minmax(0, 1fr))' }}
      >
        <span />
        {SLOT_SHORT.map((l) => (
          <span key={l} className="pb-1 text-center text-[10px] text-muted">
            {l}
          </span>
        ))}

        {matrix.map((row, d) => (
          <Fragment key={DAYS[d]}>
            <span className="text-[11px] text-muted">{DAYS[d]}</span>
            {row.map((v, s) => {
              const isActive = active.d === d && active.s === s
              return (
                <button
                  key={s}
                  onClick={() => setSel({ d, s })}
                  onMouseEnter={() => setSel({ d, s })}
                  aria-label={`${DAYS[d]} ${SLOT_LABELS[s]}: ${v} orders`}
                  className={`grid h-9 place-items-center rounded-md text-[11px] font-semibold transition sm:h-11 ${
                    isActive ? 'ring-2 ring-brand ring-offset-1 ring-offset-card' : ''
                  }`}
                  style={{ background: shade(v) }}
                >
                  {v > 0 && (
                    <span className={`hidden sm:block ${v / max > 0.55 ? 'text-white' : 'text-muted'}`}>
                      {v}
                    </span>
                  )}
                </button>
              )
            })}
          </Fragment>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 text-[11px] text-muted">
        <span>Each column is a 2-hour slot</span>
        <span className="flex items-center gap-1.5">
          Less
          {[0, 0.3, 0.6, 1].map((p) => (
            <span key={p} className="size-3.5 rounded" style={{ background: shade(Math.max(1, max * p)) }} />
          ))}
          More
        </span>
      </div>

      <dl className="mt-5 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
        <div className="bg-bg p-3">
          <dt className="text-[11px] text-muted">Busiest slot</dt>
          <dd className="mt-0.5 text-sm font-semibold">
            {DAYS[peak.d]} {SLOT_LABELS[peak.s]}
          </dd>
        </div>
        <div className="bg-bg p-3">
          <dt className="text-[11px] text-muted">Busiest day</dt>
          <dd className="mt-0.5 text-sm font-semibold">
            {DAYS[busiest]} <span className="font-normal text-muted">({totals[busiest]} orders)</span>
          </dd>
        </div>
        <div className="bg-bg p-3">
          <dt className="text-[11px] text-muted">Quietest day</dt>
          <dd className="mt-0.5 text-sm font-semibold">
            {DAYS[quietest]} <span className="font-normal text-muted">({totals[quietest]} orders)</span>
          </dd>
        </div>
      </dl>
    </div>
  )
}