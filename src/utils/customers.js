const PALETTE = [
  'var(--color-brand)',
  'var(--color-cyan)',
  'var(--color-violet)',
  'var(--color-ok)',
  'var(--color-warn)',
]

export const initials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')

export const colorFor = (name) => {
  let h = 0
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return PALETTE[h % PALETTE.length]
}

export function waLink(phone) {
  const d = (phone || '').replace(/\D/g, '')
  if (!d) return ''
  const n = d.startsWith('92') ? d : d.startsWith('0') ? `92${d.slice(1)}` : d
  return `https://wa.me/${n}`
}

export function ago(iso, now = Date.now()) {
  const days = Math.floor((now - new Date(iso).getTime()) / 864e5)
  if (days < 0) return 'Upcoming'
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 30) return `${days} days ago`
  const m = Math.floor(days / 30)
  return `${m} month${m > 1 ? 's' : ''} ago`
}

export const isRepeat = (c) => c.count >= 2
export const isVip = (c) => c.count >= 4

export function buildCustomers(orders, now = Date.now()) {
  const map = new Map()

  for (const o of orders) {
    const key = o.customer.trim().toLowerCase()
    if (!key) continue
    if (!map.has(key)) map.set(key, { key, name: o.customer.trim(), orders: [] })
    map.get(key).orders.push(o)
  }

  const top = (obj) => Object.entries(obj).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '—'

  return [...map.values()].map((c) => {
    const list = [...c.orders].sort((a, b) => new Date(b.dueAt) - new Date(a.dueAt))
    const spend = list.reduce((s, o) => s + o.total, 0)

    const branches = {}
    const items = {}
    for (const o of list) {
      branches[o.branch] = (branches[o.branch] || 0) + 1
      for (const it of o.items) items[it.name] = (items[it.name] || 0) + it.qty
    }

    const past = list.filter((o) => o.stage === 'delivered' || new Date(o.dueAt).getTime() <= now)
    const last = past[0] ?? list[list.length - 1]

    return {
      key: c.key,
      name: c.name,
      phone: list.find((o) => o.phone)?.phone ?? '',
      orders: list,
      count: list.length,
      spend,
      avg: Math.round(spend / list.length),
      favBranch: top(branches),
      favItem: top(items),
      lastDate: last.dueAt,
    }
  })
}