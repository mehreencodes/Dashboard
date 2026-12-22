export default function StatStrip({ stats }) {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="bg-card p-4">
          <p className="text-xs text-muted">{s.label}</p>
          <p className={`mt-1 truncate text-2xl font-semibold ${s.tone ?? ''}`}>{s.value}</p>
          <p className="mt-0.5 truncate text-xs text-muted">{s.hint}</p>
        </div>
      ))}
    </div>
  )
}