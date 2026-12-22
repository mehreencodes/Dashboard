import { useMemo } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { AlertTriangle, Flame, PackageX, ArrowRight } from 'lucide-react'
import { useOrders } from '../store/useOrders'
import { useStock } from '../store/useStock'
import { useUI } from '../store/useUI'
import useNow from '../hooks/useNow'
import { BRANCHES, localizeList } from '../data/branches'
import { historyOrders } from '../data/history'
import { money, isOverdue } from '../utils/format'
import { stockStatus } from '../utils/stock'
import {
  dayStart,
  lastDays,
  perDay,
  hourSlots,
  SLOT_LABELS,
  weekdayCounts,
  topItems,
} from '../utils/insights'
import Card from '../components/ui/Card'
import AttentionCard from '../components/overview/AttentionCard'
import KpiCard from '../components/overview/KpiCard'
import UpcomingList from '../components/overview/UpcomingList'
import BranchLoad from '../components/overview/BranchLoad'
import TopItems from '../components/overview/TopItems'
import LineAreaChart from '../components/charts/LineAreaChart'
import BarChart from '../components/charts/BarChart'
import Donut from '../components/charts/Donut'

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`
const add = (a) => a.reduce((s, x) => s + x, 0)
const sumTotal = (l) => l.reduce((s, o) => s + o.total, 0)

const SOURCES = [
  { key: 'WhatsApp', color: 'var(--color-brand)' },
  { key: 'Walk-in', color: 'var(--color-cyan)' },
  { key: 'Phone', color: 'var(--color-violet)' },
  { key: 'Custom cake', color: 'var(--color-warn)' },
]
const BRANCH_COLORS = ['var(--color-brand)', 'var(--color-cyan)', 'var(--color-violet)', 'var(--color-ok)']
const WEEKDAYS = [
  { s: 'Mon', f: 'Monday' },
  { s: 'Tue', f: 'Tuesday' },
  { s: 'Wed', f: 'Wednesday' },
  { s: 'Thu', f: 'Thursday' },
  { s: 'Fri', f: 'Friday' },
  { s: 'Sat', f: 'Saturday' },
  { s: 'Sun', f: 'Sunday' },
]

const Empty = ({ children }) => <p className="py-12 text-center text-sm text-muted">{children}</p>

export default function Overview() {
  const { branch } = useOutletContext()
  const orders = useOrders((s) => s.orders)
  const showHistory = useOrders((s) => s.showHistory)
  const stock = useStock((s) => s.items)
  const openOrder = useUI((s) => s.openOrder)
  const now = useNow()

  const history = useMemo(() => (showHistory ? localizeList(historyOrders()) : []), [showHistory])

  const d = useMemo(() => {
    const inBranch = (x) => branch === 'All' || x.branch === branch
    const everything = [...orders, ...history]
    const scoped = everything.filter(inBranch)
    const live = orders.filter(inBranch)
    const liveStock = stock.filter(inBranch)

    const open = live.filter((o) => o.stage !== 'delivered')
    const byDue = (a, b) => new Date(a.dueAt) - new Date(b.dueAt)

    // 7 din ka trend (due date ke hisaab se)
    const days = lastDays(now, 7)
    const counts = perDay(scoped, days, (l) => l.length)
    const values = perDay(scoped, days, sumTotal)
    const avgs = perDay(scoped, days, (l) => (l.length ? Math.round(sumTotal(l) / l.length) : 0))
    const delivered = perDay(scoped, days, (l) => l.filter((o) => o.stage === 'delivered').length)

    const nOrders = add(counts)
    const nDelivered = add(delivered)

    const today = dayStart(now)
    const tomorrow = dayStart(now, 1)

    return {
      scoped,
      open,
      overdue: open.filter((o) => isOverdue(o, now)).sort(byDue),
      urgent: open.filter((o) => o.urgent && !isOverdue(o, now)),
      fresh: open.filter((o) => o.stage === 'new'),
      restock: liveStock.filter((i) => stockStatus(i) !== 'ok').length,
      outCount: liveStock.filter((i) => stockStatus(i) === 'out').length,
      next: [...open].sort(byDue).slice(0, 6),

      counts,
      values,
      avgs,
      delivered,
      nOrders,
      nDelivered,
      totalValue: add(values),
      avgOrder: nOrders ? Math.round(add(values) / nOrders) : 0,
      deliveredPct: nOrders ? Math.round((nDelivered / nOrders) * 100) : 0,

      hourToday: hourSlots(scoped, today),
      hourTomorrow: hourSlots(scoped, tomorrow),

      weekday: weekdayCounts(scoped).map((v, i) => ({
        label: WEEKDAYS[i].s,
        full: WEEKDAYS[i].f,
        value: v,
      })),

      sources: SOURCES.map((s) => ({
        label: s.key,
        color: s.color,
        value: scoped.filter((o) => o.type === s.key).length,
      })),

      branchShare: BRANCHES.filter((b) => b !== 'All').map((b, i) => ({
        label: b,
        color: BRANCH_COLORS[i % BRANCH_COLORS.length],
        value: everything.filter((o) => o.branch === b).length,
      })),

      top: topItems(scoped),
    }
  }, [orders, history, stock, branch, now])

  const attention = []
  if (d.overdue.length) {
    attention.push({
      key: 'overdue',
      icon: AlertTriangle,
      tone: 'danger',
      to: '/board',
      text: `${plural(d.overdue.length, 'order')} overdue`,
      hint: `Oldest: ${d.overdue[0].customer} · ${d.overdue[0].branch}`,
    })
  }
  if (d.urgent.length) {
    attention.push({
      key: 'urgent',
      icon: Flame,
      tone: 'warn',
      to: '/board',
      text: `${plural(d.urgent.length, 'urgent order')} in progress`,
    })
  }

  if (d.restock) {
    attention.push({
      key: 'stock',
      icon: PackageX,
      tone: 'warn',
      to: '/stock',
      text: `${plural(d.restock, 'stock item')} to restock`,
      hint: d.outCount ? `${d.outCount} out of stock` : undefined,
    })
  }

  const h = new Date(now).getHours()
  const greet = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
  const date = new Date(now).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold sm:text-2xl">{greet}</h2>
        <p className="mt-1 text-sm text-muted">
          {date} · {branch === 'All' ? 'All branches' : branch}
        </p>
      </div>

      <AttentionCard items={attention} />

      {/* KPIs (last 7 days) */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <KpiCard
          label="Orders"
          value={d.nOrders}
          hint={`${d.open.length} active now`}
          data={d.counts}
          color="var(--color-brand)"
        />
        <KpiCard
          label="Order value"
          value={money(d.totalValue)}
          hint="last 7 days"
          data={d.values}
          color="var(--color-cyan)"
        />
        <KpiCard
          label="Avg order"
          value={money(d.avgOrder)}
          hint="per order"
          data={d.avgs}
          color="var(--color-violet)"
        />
        <KpiCard
          label="Delivered"
          value={d.nDelivered}
          hint={`${d.deliveredPct}% of orders`}
          data={d.delivered}
          color="var(--color-ok)"
        />
      </div>

      {/* Time of day + branches */}
      <div className="grid gap-5 lg:grid-cols-3">
        <Card
          className="lg:col-span-2"
          title="Orders by time of day"
          subtitle="Delivery slots, today vs tomorrow. Touch the chart for details"
        >
          <LineAreaChart
            labels={SLOT_LABELS}
            series={[
              { name: 'Today', values: d.hourToday, color: 'var(--color-brand)' },
              { name: 'Tomorrow', values: d.hourTomorrow, color: 'var(--color-violet)', dashed: true, area: false },
            ]}
          />
        </Card>

        <Card title="Branches right now" subtitle="Active orders per branch">
          <BranchLoad orders={orders} now={now} selected={branch} />
        </Card>
      </div>

      {/* Breakdowns */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <Card title="Order source" subtitle="All recorded orders">
          {d.scoped.length ? <Donut data={d.sources} centerLabel="Orders" /> : <Empty>No orders yet.</Empty>}
        </Card>

        <Card title="Branch share" subtitle="All recorded orders">
          {d.branchShare.some((b) => b.value) ? (
            <Donut data={d.branchShare} centerLabel="Orders" />
          ) : (
            <Empty>No orders yet.</Empty>
          )}
        </Card>

        <Card title="Busiest days" subtitle="Orders per weekday" className="md:col-span-2 xl:col-span-1">
          {d.scoped.length ? <BarChart data={d.weekday} /> : <Empty>No orders yet.</Empty>}
        </Card>
      </div>

      {/* Lists */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card
          title="Upcoming deliveries"
          subtitle="Closest deadlines first"
          action={
            <Link
              to="/board"
              className="flex shrink-0 items-center gap-1 text-xs font-semibold text-brand hover:underline"
            >
              All orders <ArrowRight size={13} />
            </Link>
          }
        >
          <UpcomingList orders={d.next} now={now} onNew={openOrder} />
        </Card>

        <Card title="Top selling items" subtitle="Units sold, all recorded orders">
          <TopItems items={d.top} />
        </Card>
      </div>
    </div>
  )
}