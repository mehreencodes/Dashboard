import { useMemo } from 'react'
import { useOrders } from '../store/useOrders'
import { useStock } from '../store/useStock'
import { useNotifs } from '../store/useNotifs'
import { isOverdue, dueInfo } from '../utils/format'
import { stockStatus } from '../utils/stock'
import useNow from './useNow'

export default function useNotifications() {
  const orders = useOrders((s) => s.orders)
  const stock = useStock((s) => s.items)
  const read = useNotifs((s) => s.read)
  const markOne = useNotifs((s) => s.markOne)
  const markAll = useNotifs((s) => s.markAll)
  const now = useNow()

  const items = useMemo(() => {
    const list = []

    for (const o of orders) {
      if (o.stage === 'delivered') continue
      const num = o.id.replace('ORD-', '#')
      const base = { to: '/board', text: `${o.customer} · ${o.branch}`, meta: dueInfo(o.dueAt, o.stage, now).text }

      if (isOverdue(o, now)) {
        list.push({ ...base, id: `overdue:${o.id}`, tone: 'danger', rank: 0, title: `Order ${num} is overdue` })
      } else if (o.urgent) {
        list.push({ ...base, id: `urgent:${o.id}`, tone: 'warn', rank: 2, title: `Urgent order ${num}` })
      } else if (o.stage === 'new') {
        list.push({ ...base, id: `new:${o.id}`, tone: 'brand', rank: 3, title: `New order ${num}` })
      }
    }

    for (const i of stock) {
      const st = stockStatus(i)
      if (st === 'out') {
        list.push({
          id: `stock-out:${i.id}`,
          tone: 'danger',
          rank: 1,
          to: '/stock',
          title: `${i.name} is out of stock`,
          text: i.branch,
          meta: 'Restock now',
        })
      } else if (st === 'low') {
        list.push({
          id: `stock-low:${i.id}`,
          tone: 'warn',
          rank: 2,
          to: '/stock',
          title: `${i.name} is running low`,
          text: i.branch,
          meta: `${i.qty} ${i.unit} left`,
        })
      }
    }

    return list.sort((a, b) => a.rank - b.rank)
  }, [orders, stock, now])

  return {
    items,
    unread: items.filter((i) => !read.includes(i.id)).length,
    isUnread: (id) => !read.includes(id),
    markOne,
    markAll: () => markAll(items.map((i) => i.id)),
  }
}