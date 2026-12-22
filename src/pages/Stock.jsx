import { useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { Search, Plus, Package } from 'lucide-react'
import { useStock } from '../store/useStock'
import { useUI } from '../store/useUI'
import { stockStatus, severity } from '../utils/stock'
import StockRow from '../components/stock/StockRow'
import AddItemSheet from '../components/stock/AddItemSheet'

export default function Stock() {
  const { branch } = useOutletContext()
  const items = useStock((s) => s.items)
  const restock = useStock((s) => s.restock)
  const showToast = useUI((s) => s.showToast)

  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [adding, setAdding] = useState(false)

  const scoped = useMemo(
    () => items.filter((i) => branch === 'All' || i.branch === branch),
    [items, branch]
  )

  const counts = useMemo(
    () => ({
      all: scoped.length,
      low: scoped.filter((i) => stockStatus(i) === 'low').length,
      out: scoped.filter((i) => stockStatus(i) === 'out').length,
    }),
    [scoped]
  )

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return scoped
      .filter((i) => {
        const st = stockStatus(i)
        if (filter === 'low' && st !== 'low') return false
        if (filter === 'out' && st !== 'out') return false
        if (q && !`${i.name} ${i.category} ${i.branch}`.toLowerCase().includes(q)) return false
        return true
      })
      .sort(
        (a, b) =>
          severity[stockStatus(a)] - severity[stockStatus(b)] || a.name.localeCompare(b.name)
      )
  }, [scoped, filter, query])

  const handleRestock = (item, amount) => {
    restock(item.id, amount)
    showToast(`Added ${amount} ${item.unit} to ${item.name} (${item.branch})`)
  }

  const chips = [
    { key: 'all', label: 'All', count: counts.all },
    { key: 'low', label: 'Low', count: counts.low },
    { key: 'out', label: 'Out', count: counts.out },
  ]

  if (!items.length) {
    return (
      <>
        <div className="grid place-items-center rounded-xl border border-dashed border-line px-6 py-20 text-center">
          <span className="grid size-12 place-items-center rounded-xl bg-brand/15 text-brand">
            <Package size={22} />
          </span>
          <p className="mt-4 font-semibold">No stock items yet</p>
          <p className="mt-1 max-w-xs text-sm text-muted">
            Add the ingredients and packaging you track. You&apos;ll be alerted before they run out.
          </p>
          <button
            onClick={() => setAdding(true)}
            className="mt-5 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Add item
          </button>
        </div>
        {adding && <AddItemSheet defaultBranch={branch} onClose={() => setAdding(false)} />}
      </>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex w-full items-center gap-2 rounded-lg border border-line bg-card px-3 py-2.5 text-muted focus-within:border-brand/60 sm:w-72">
          <Search size={16} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search stock..."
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

        <button
          onClick={() => setAdding(true)}
          className="ml-auto flex items-center gap-2 rounded-lg border border-line bg-card px-3.5 py-2 text-sm font-semibold transition hover:border-brand/60"
        >
          <Plus size={16} />
          <span>Add item</span>
        </button>
      </div>

      {visible.length ? (
        <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-card">
          {visible.map((i) => (
            <StockRow key={i.id} item={i} onRestock={handleRestock} />
          ))}
        </ul>
      ) : (
        <div className="rounded-xl border border-dashed border-line py-14 text-center text-sm text-muted">
          No items match your search.
        </div>
      )}

      {adding && <AddItemSheet defaultBranch={branch} onClose={() => setAdding(false)} />}
    </div>
  )
}