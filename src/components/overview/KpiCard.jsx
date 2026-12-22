import Sparkline from '../charts/Sparkline'

export default function KpiCard({ label, value, hint, data, color }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-card">
      <div className="p-4 pb-2">
        <p className="text-xs text-muted">{label}</p>
        <p className="mt-1 truncate text-2xl font-semibold">{value}</p>
        <p className="mt-0.5 truncate text-xs text-muted">{hint}</p>
      </div>
      <Sparkline data={data} color={color} />
    </div>
  )
}