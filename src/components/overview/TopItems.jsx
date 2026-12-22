export default function TopItems({ items }) {
  if (!items.length) {
    return <p className="py-10 text-center text-sm text-muted">No sales recorded yet.</p>
  }

  const max = Math.max(...items.map((i) => i.sold))

  return (
    <ul className="space-y-3.5">
      {items.map((item, idx) => (
        <li key={item.name}>
          <div className="flex items-center justify-between gap-2 text-sm">
            <span className="flex min-w-0 items-center gap-2.5">
              <span className="w-3 text-xs text-muted">{idx + 1}</span>
              <span className="truncate">{item.name}</span>
            </span>
            <span className="font-semibold">{item.sold}</span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line">
            <div
              className="h-full rounded-full bg-brand"
              style={{ width: `${(item.sold / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  )
}