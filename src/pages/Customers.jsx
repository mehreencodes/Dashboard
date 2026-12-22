import { useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { Search, Users } from 'lucide-react'
import { useOrders } from '../store/useOrders'
import { useUI } from '../store/useUI'
import useNow from '../hooks/useNow'
import { historyOrders } from '../data/history'
import { localizeList } from '../data/branches'
import { buildCustomers, isRepeat } from '../utils/customers'
import { money } from '../utils/format'
import CustomerRow, { ListHeader } from '../components/customers/CustomerRow'
import CustomerDrawer from '../components/customers/CustomerDrawer'

const PAGE = 12

const SORTS = [
  { key: 'spend', label: 'Top spenders' },
  { key: 'orders', label: 'Most orders' },
  { key: 'recent', label: 'Most recent' },
]

export default function Customers() {
  const { branch } = useOutletContext()
  const orders = useOrders((s) => s.orders)
  const showHistory = useOrders((s) => s.showHistory)
  const openNew = useUI((s) => s.openOrder)
  const now = useNow()

  const history = useMemo(() => (showHistory ? localizeList(historyOrders()) : []), [showHistory])

  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState('spend')
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(PAGE)
  const [selected, setSelected] = useState(null)

  const scopedOrders = useMemo(
    () => [...orders, ...history].filter((o) => branch === 'All' || o.branch === branch),
    [orders, history, branch]
  )

  const customers = useMemo(() => buildCustomers(scopedOrders, now), [scopedOrders, now])

  const stats = useMemo(() => {
    const total = customers.length
    const repeat = customers.filter(isRepeat).length
    const spend = customers.reduce((s, c) => s + c.spend, 0)
    return {
      total,
      repeat,
      pct: total ? Math.round((repeat / total) * 100) : 0,
      avg: total ? Math.round(spend / total) : 0,
    }
  }, [customers])

  const counts = {
    all: customers.length,
    repeat: customers.filter(isRepeat).length,
    new: customers.filter((c) => !isRepeat(c)).length,
  }

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return customers
      .filter((c) => {
        if (filter === 'repeat' && !isRepeat(c)) return false
        if (filter === 'new' && isRepeat(c)) return false
        if (q && !`${c.name} ${c.phone}`.toLowerCase().includes(q)) return false
        return true
      })
      .sort((a, b) => {
        if (sort === 'orders') return b.count - a.count || b.spend - a.spend
        if (sort === 'recent') return new Date(b.lastDate) - new Date(a.lastDate)
        return b.spend - a.spend
      })
  }, [customers, filter, sort, query])

  const reset = (fn) => (v) => {
    fn(v)
    setLimit(PAGE)
  }

  const selectedCustomer = customers.find((c) => c.key === selected)

  const chips = [
    { key: 'all', label: 'All' },
    { key: 'repeat', label: 'Repeat' },
    { key: 'new', label: 'New' },
  ]

  if (!customers.length && !query && filter === 'all') {
    return (
      <div className="grid place-items-center rounded-xl border border-dashed border-line px-6 py-20 text-center">
        <span className="grid size-12 place-items-center rounded-xl bg-brand/15 text-brand">
          <Users size={22} />
        </span>
        <p className="mt-4 font-semibold">No customers yet</p>
        <p className="mt-1 max-w-xs text-sm text-muted">
          Customers are added automatically when you create an order.
        </p>
        <button
          onClick={openNew}
          className="mt-5 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
        >
          New order
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
        <div className="bg-card p-3.5 sm:p-4">
          <p className="text-xs text-muted">Customers</p>
          <p className="mt-1 text-xl font-semibold sm:text-2xl">{stats.total}</p>
        </div>
        <div className="bg-card p-3.5 sm:p-4">
          <p className="text-xs text-muted">Repeat</p>
          <p className="mt-1 text-xl font-semibold sm:text-2xl">
            {stats.repeat} <span className="text-sm font-normal text-muted">({stats.pct}%)</span>
          </p>
        </div>
        <div className="bg-card p-3.5 sm:p-4">
          <p className="text-xs text-muted">Avg spend</p>
          <p className="mt-1 truncate text-xl font-semibold sm:text-2xl">{money(stats.avg)}</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex w-full items-center gap-2 rounded-lg border border-line bg-card px-3 py-2.5 text-muted focus-within:border-brand/60 sm:w-72">
          <Search size={16} />
          <input
            value={query}
            onChange={(e) => reset(setQuery)(e.target.value)}
            placeholder="Search name or phone..."
            className="w-full bg-transparent text-base text-ink outline-none placeholder:text-muted sm:text-sm"
          />
        </div>

        <div className="flex gap-2">
          {chips.map((c) => (
            <button
              key={c.key}
              onClick={() => reset(setFilter)(c.key)}
              className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
                filter === c.key
                  ? 'border-brand/60 bg-brand/15 text-ink'
                  : 'border-line bg-card text-muted hover:text-ink'
              }`}
            >
              {c.label}
              <span className="text-xs opacity-70">{counts[c.key]}</span>
            </button>
          ))}
        </div>

        <select
          value={sort}
          onChange={(e) => reset(setSort)(e.target.value)}
          aria-label="Sort customers"
          className="ml-auto h-10 rounded-lg border border-line bg-card px-3 text-base text-ink outline-none focus:border-brand/60 sm:text-sm"
        >
          {SORTS.map((s) => (
            <option key={s.key} value={s.key}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      {/* List */}
      {visible.length ? (
        <div className="overflow-hidden rounded-xl border border-line bg-card">
          <ListHeader />
          <ul className="divide-y divide-line">
            {visible.slice(0, limit).map((c) => (
              <CustomerRow key={c.key} customer={c} now={now} onOpen={setSelected} />
            ))}
          </ul>
          {visible.length > limit && (
            <button
              onClick={() => setLimit((l) => l + PAGE)}
              className="w-full border-t border-line py-3 text-sm font-semibold text-brand transition hover:bg-bg/60"
            >
              Show {Math.min(PAGE, visible.length - limit)} more
            </button>
          )}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-line py-14 text-center text-sm text-muted">
          No customers found.
        </div>
      )}

      {selectedCustomer && (
        <CustomerDrawer customer={selectedCustomer} now={now} onClose={() => setSelected(null)} />
      )}
    </div>
  )
}