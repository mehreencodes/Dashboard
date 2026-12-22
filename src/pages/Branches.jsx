import { useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { useOrders } from '../store/useOrders'
import { useStock } from '../store/useStock'
import useNow from '../hooks/useNow'
import { BRANCHES, localizeList } from '../data/branches'
import { historyOrders } from '../data/history'
import { heatFromOrders } from '../data/heatmap'
import { money, isOverdue } from '../utils/format'
import { stockStatus } from '../utils/stock'
import Card from '../components/ui/Card'
import BranchCard from '../components/branches/BranchCard'
import Heatmap from '../components/branches/Heatmap'

const COLORS = ['var(--color-brand)', 'var(--color-cyan)', 'var(--color-violet)', 'var(--color-ok)']

export default function Branches() {
  const { branch } = useOutletContext()
  const orders = useOrders((s) => s.orders)
  const showHistory = useOrders((s) => s.showHistory)
  const stock = useStock((s) => s.items)
  const now = useNow()
  const [metric, setMetric] = useState('revenue')

  const history = useMemo(() => (showHistory ? localizeList(historyOrders()) : []), [showHistory])

  const rows = useMemo(
    () =>
      BRANCHES.filter((b) => b !== 'All').map((name, i) => {
        const os = orders.filter((o) => o.branch === name)
        const revenue = os.reduce((s, o) => s + o.total, 0)
        const open = os.filter((o) => o.stage !== 'delivered')
        return {
          name,
          color: COLORS[i % COLORS.length],
          orders: os.length,
          revenue,
          avg: os.length ? Math.round(revenue / os.length) : 0,
          active: open.length,
          overdue: open.filter((o) => isOverdue(o, now)).length,
          alerts: stock.filter((x) => x.branch === name && stockStatus(x) !== 'ok').length,
        }
      }),
    [orders, stock, now]
  )

  const top = rows.reduce((a, b) => (b.revenue > a.revenue ? b : a), rows[0])
  const topName = top && top.revenue > 0 ? top.name : null

  const matrix = useMemo(
    () => heatFromOrders([...orders, ...history].filter((o) => branch === 'All' || o.branch === branch)),
    [orders, history, branch]
  )

  const valueOf = (r) => (metric === 'revenue' ? r.revenue : r.orders)
  const totalValue = rows.reduce((s, r) => s + valueOf(r), 0)
  const maxValue = Math.max(...rows.map(valueOf), 1)

  const toggle = (
    <div className="flex rounded-lg border border-line bg-bg p-0.5 text-xs font-semibold">
      {[
        { key: 'revenue', label: 'Value' },
        { key: 'orders', label: 'Orders' },
      ].map((m) => (
        <button
          key={m.key}
          onClick={() => setMetric(m.key)}
          className={`rounded-md px-2.5 py-1 transition ${
            metric === m.key ? 'bg-brand text-white' : 'text-muted hover:text-ink'
          }`}
        >
          {m.label}
        </button>
      ))}
    </div>
  )

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {rows.map((r) => (
          <BranchCard key={r.name} row={r} isTop={r.name === topName} selected={branch === r.name} />
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card
          className="lg:col-span-2"
          title="Busy hours"
          subtitle={`Orders by day and time · ${branch === 'All' ? 'all branches' : branch}`}
        >
          <Heatmap matrix={matrix} />
        </Card>

        <Card title="Branch comparison" subtitle="Share of total" action={toggle}>
          <ul className="space-y-5">
            {rows.map((r) => {
              const v = valueOf(r)
              const share = totalValue ? Math.round((v / totalValue) * 100) : 0
              return (
                <li key={r.name}>
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="size-2.5 shrink-0 rounded-full" style={{ background: r.color }} />
                      <span className="truncate">{r.name}</span>
                    </span>
                    <span className="shrink-0 font-semibold">
                      {metric === 'revenue' ? money(v) : v}
                      <span className="ml-2 text-xs font-normal text-muted">{share}%</span>
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${(v / maxValue) * 100}%`, background: r.color }}
                    />
                  </div>
                </li>
              )
            })}
          </ul>
        </Card>
      </div>
    </div>
  )
}