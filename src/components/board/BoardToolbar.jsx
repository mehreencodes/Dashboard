import { Search } from 'lucide-react'

export default function BoardToolbar({ filter, setFilter, counts, query, setQuery }) {
  const chips = [
    { key: 'all', label: 'All', count: counts.all },
    { key: 'urgent', label: 'Urgent', count: counts.urgent },
    { key: 'overdue', label: 'Overdue', count: counts.overdue },
  ]

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex w-full items-center gap-2 rounded-lg border border-line bg-card px-3 py-2.5 text-muted focus-within:border-brand/60 sm:w-72">
        <Search size={16} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search customer, item or #"
          className="w-full bg-transparent text-base text-ink outline-none placeholder:text-muted sm:text-sm"
        />
      </div>

      <div className="flex gap-2">
        {chips.map((c) => (
          <button
            key={c.key}
            onClick={() => setFilter(c.key)}
            className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
              filter === c.key
                ? 'border-brand/60 bg-brand/15 text-ink'
                : 'border-line bg-card text-muted hover:text-ink'
            }`}
          >
            {c.label}
            <span className="text-xs opacity-70">{c.count}</span>
          </button>
        ))}
      </div>
    </div>
  )
}