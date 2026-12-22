export const money = (n) => `Rs ${n.toLocaleString('en-PK')}`

export const isOverdue = (order, now = Date.now()) =>
  order.stage !== 'delivered' && new Date(order.dueAt).getTime() < now

const fmt = (m) => (m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? ` ${m % 60}m` : ''}` : `${m}m`)

export function dueInfo(iso, stage, now = Date.now()) {
  if (stage === 'delivered') return { text: 'Delivered', tone: 'ok' }

  const d = new Date(iso)
  const diff = Math.round((d.getTime() - now) / 60000)

  if (diff < 0) return { text: `Overdue ${fmt(-diff)}`, tone: 'danger' }
  if (diff <= 120) return { text: `Due in ${fmt(diff)}`, tone: 'warn' }

  const time = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
  const tomorrow = new Date(now + 864e5)
  let day
  if (d.toDateString() === new Date(now).toDateString()) day = 'Today'
  else if (d.toDateString() === tomorrow.toDateString()) day = 'Tomorrow'
  else day = d.toLocaleDateString('en-US', { weekday: 'short' })

  return { text: `${day} ${time}`, tone: 'muted' }
}