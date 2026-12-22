import { useState } from 'react'
import { Sun, Moon, Download, RotateCcw, Trash2, Check, FileSpreadsheet } from 'lucide-react'
import Card from '../components/ui/Card'
import useTheme from '../hooks/useTheme'
import { useOrders } from '../store/useOrders'
import { useStock } from '../store/useStock'
import { useUI } from '../store/useUI'
import { BRANCHES, DEFAULT_BRANCHES, setBranchNames, localizeList } from '../data/branches'
import { historyOrders } from '../data/history'
import { STAGES } from '../data/stages'
import { buildCustomers } from '../utils/customers'
import { downloadCsv, today } from '../utils/csv'

const field =
  'w-full rounded-lg border border-line bg-bg px-3.5 py-2.5 text-base text-ink outline-none placeholder:text-muted/70 focus:border-brand/70 focus:ring-2 focus:ring-brand/20 sm:text-sm'

/* ---------- Branch names ---------- */
function BranchNames() {
  const current = BRANCHES.slice(1)
  const [names, setNames] = useState(current)

  const renameOrders = useOrders((s) => s.renameBranches)
  const renameStock = useStock((s) => s.renameBranches)
  const bump = useUI((s) => s.bumpBranches)
  const showToast = useUI((s) => s.showToast)

  const errorFor = (i) => {
    const v = names[i].trim()
    if (!v) return 'Name is required'
    if (v.length > 24) return 'Maximum 24 characters'
    if (v.toLowerCase() === 'all') return '"All" is reserved'
    if (names.some((n, j) => j !== i && n.trim().toLowerCase() === v.toLowerCase()))
      return 'Each branch needs a different name'
    return ''
  }

  const errors = names.map((_, i) => errorFor(i))
  const hasError = errors.some(Boolean)
  const dirty = names.some((n, i) => n.trim() !== current[i])
  const isDefault = current.every((n, i) => n === DEFAULT_BRANCHES[i])

  const apply = (next, message) => {
    const map = Object.fromEntries(current.map((n, i) => [n, next[i]]))
    setBranchNames(next)
    renameOrders(map)
    renameStock(map)
    bump()
    showToast(message)
  }

  const save = () => {
    if (hasError || !dirty) return
    apply(
      names.map((n) => n.trim().replace(/\s+/g, ' ')),
      'Branch names updated everywhere'
    )
  }

  const reset = () => {
    if (window.confirm('Restore default branch names (Branch 1 to 4)?')) {
      apply([...DEFAULT_BRANCHES], 'Default branch names restored')
    }
  }

  return (
    <Card
      title="Branch names"
      subtitle="Use your real branch names. Orders and stock are updated automatically"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {names.map((n, i) => (
          <div key={i}>
            <label htmlFor={`branch-${i}`} className="mb-1.5 block text-xs font-semibold text-muted">
              Branch {i + 1}
            </label>
            <input
              id={`branch-${i}`}
              value={n}
              maxLength={40}
              onChange={(e) => setNames((list) => list.map((x, j) => (j === i ? e.target.value : x)))}
              placeholder={DEFAULT_BRANCHES[i]}
              className={`${field} ${errors[i] && dirty ? 'border-danger/60' : ''}`}
            />
            {errors[i] && <p className="mt-1 text-xs text-danger">{errors[i]}</p>}
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          onClick={save}
          disabled={!dirty || hasError}
          className="flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Check size={16} /> Save names
        </button>
        {!isDefault && (
          <button
            onClick={reset}
            className="rounded-lg px-2.5 py-2 text-sm text-muted transition hover:bg-bg hover:text-ink"
          >
            Restore defaults
          </button>
        )}
      </div>
    </Card>
  )
}

/* ---------- Appearance ---------- */
function Appearance() {
  const { theme, setTheme } = useTheme()
  const opts = [
    { key: 'dark', label: 'Dark', icon: Moon },
    { key: 'light', label: 'Light', icon: Sun },
  ]

  return (
    <Card title="Appearance" subtitle="Choose how the dashboard looks">
      <div className="grid grid-cols-2 gap-3">
        {opts.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setTheme(key)}
            aria-pressed={theme === key}
            className={`flex items-center justify-center gap-2.5 rounded-lg border px-4 py-3 text-sm font-semibold transition ${
              theme === key
                ? 'border-brand/60 bg-brand/15 text-ink'
                : 'border-line bg-bg text-muted hover:text-ink'
            }`}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </div>
    </Card>
  )
}

/* ---------- Data ---------- */
function DataCard() {
  const orders = useOrders((s) => s.orders)
  const stock = useStock((s) => s.items)
  const resetDemo = useOrders((s) => s.resetDemo)
  const clearAll = useOrders((s) => s.clearAll)
  const resetStock = useStock((s) => s.resetStock)
  const clearStock = useStock((s) => s.clearStock)
  const showToast = useUI((s) => s.showToast)

  const exportOrders = () => {
    downloadCsv(
      `orders-${today()}.csv`,
      ['Order ID', 'Customer', 'Phone', 'Branch', 'Source', 'Stage', 'Due', 'Items', 'Total (Rs)', 'Urgent', 'Note'],
      orders.map((o) => [
        o.id,
        o.customer,
        o.phone ?? '',
        o.branch,
        o.type,
        STAGES.find((s) => s.key === o.stage)?.label ?? o.stage,
        new Date(o.dueAt).toLocaleString('en-GB'),
        o.items.map((x) => `${x.qty}x ${x.name}`).join('; '),
        o.total,
        o.urgent ? 'Yes' : 'No',
        o.note,
      ])
    )
    showToast('Orders exported')
  }

  const exportStock = () => {
    downloadCsv(
      `stock-${today()}.csv`,
      ['Item', 'Category', 'Branch', 'Quantity', 'Unit', 'Minimum', 'Maximum'],
      stock.map((i) => [i.name, i.category, i.branch, i.qty, i.unit, i.min, i.max])
    )
    showToast('Stock exported')
  }

  const exportCustomers = () => {
    const { orders: live, showHistory } = useOrders.getState()
    const all = [...live, ...(showHistory ? localizeList(historyOrders()) : [])]
    const rows = buildCustomers(all).sort((a, b) => b.spend - a.spend)
    downloadCsv(
      `customers-${today()}.csv`,
      ['Customer', 'Phone', 'Orders', 'Total spent (Rs)', 'Avg order (Rs)', 'Usual branch', 'Favourite item', 'Last order'],
      rows.map((c) => [
        c.name,
        c.phone,
        c.count,
        c.spend,
        c.avg,
        c.favBranch,
        c.favItem,
        new Date(c.lastDate).toLocaleDateString('en-GB'),
      ])
    )
    showToast('Customers exported')
  }

  const doReset = () => {
    if (window.confirm('Reset orders and stock to demo data? Your changes will be lost.')) {
      resetDemo()
      resetStock()
      showToast('Demo data restored')
    }
  }

  const doClear = () => {
    if (window.confirm('Delete ALL orders and stock items? Export a CSV backup first. This cannot be undone.')) {
      clearAll()
      clearStock()
      showToast('Dashboard cleared. Ready for real data')
    }
  }

  const exports = [
    { label: 'Orders', hint: `${orders.length} orders`, onClick: exportOrders },
    { label: 'Stock', hint: `${stock.length} items`, onClick: exportStock },
    { label: 'Customers', hint: 'With total spend', onClick: exportCustomers },
  ]

  return (
    <Card
      title="Data and backup"
      subtitle="Your data is saved in this browser only. Export a CSV to keep a backup"
    >
      <div className="grid gap-3 sm:grid-cols-3">
        {exports.map((e) => (
          <button
            key={e.label}
            onClick={e.onClick}
            className="flex items-center gap-3 rounded-lg border border-line bg-bg p-3.5 text-left transition hover:border-brand/50 active:scale-[0.98]"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand/15 text-brand">
              <FileSpreadsheet size={18} />
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-1.5 text-sm font-semibold">
                {e.label} <Download size={13} className="text-muted" />
              </span>
              <span className="block truncate text-xs text-muted">{e.hint}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="mt-5 rounded-lg border border-danger/30 bg-danger/5 p-4">
        <p className="text-sm font-semibold text-danger">Danger zone</p>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={doReset}
            className="flex items-center justify-center gap-2 rounded-lg border border-line bg-card px-4 py-2.5 text-sm font-semibold transition hover:border-warn/60"
          >
            <RotateCcw size={15} /> Reset demo data
          </button>
          <button
            onClick={doClear}
            className="flex items-center justify-center gap-2 rounded-lg border border-danger/40 bg-danger/10 px-4 py-2.5 text-sm font-semibold text-danger transition hover:bg-danger/20"
          >
            <Trash2 size={15} /> Start fresh (clear everything)
          </button>
        </div>
        <p className="mt-3 text-xs text-muted">
          &quot;Start fresh&quot; removes all demo orders, stock and customer history, so you can begin with real
          data.
        </p>
      </div>
    </Card>
  )
}

export default function Settings() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <BranchNames />
      <Appearance />
      <DataCard />
      <p className="pb-2 text-center text-xs text-muted">
        Branch Hub v1.0 · Built by Mehreen Khalid · Data is stored in this browser
      </p>
    </div>
  )
}