export default function Donut({ data, centerLabel = 'Total' }) {
  const total = data.reduce((s, d) => s + d.value, 0)
  const r = 40
  const c = 2 * Math.PI * r
  const visible = data.filter((d) => d.value > 0).length
  const gap = visible > 1 ? 1.5 : 0

  let acc = 0
  const arcs = data.map((d) => {
    const len = total ? (d.value / total) * c : 0
    const arc = { ...d, len, offset: acc }
    acc += len
    return arc
  })

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-5">
      <div className="relative size-36 shrink-0">
        <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
          <circle cx="50" cy="50" r={r} fill="none" strokeWidth="10" style={{ stroke: 'var(--color-line)' }} />
          {arcs.map(
            (a) =>
              a.len > 0 && (
                <circle
                  key={a.label}
                  cx="50"
                  cy="50"
                  r={r}
                  fill="none"
                  strokeWidth="10"
                  strokeDasharray={`${Math.max(a.len - gap, 0.5)} ${c}`}
                  strokeDashoffset={-a.offset}
                  style={{ stroke: a.color }}
                />
              )
          )}
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="text-2xl font-semibold leading-none">{total}</p>
            <p className="mt-1 text-[11px] text-muted">{centerLabel}</p>
          </div>
        </div>
      </div>

      <ul className="min-w-[10rem] flex-1 space-y-2.5">
        {arcs.map((a) => (
          <li key={a.label} className="flex items-center gap-2 text-sm">
            <span className="size-2.5 shrink-0 rounded-full" style={{ background: a.color }} />
            <span className="min-w-0 flex-1 truncate text-muted">{a.label}</span>
            <span className="font-semibold">{a.value}</span>
            <span className="w-9 text-right text-xs text-muted">
              {total ? Math.round((a.value / total) * 100) : 0}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}