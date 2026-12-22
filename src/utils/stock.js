export const stockStatus = (item) => (item.qty <= 0 ? 'out' : item.qty <= item.min ? 'low' : 'ok')

export const STATUS = {
  out: { label: 'Out of stock', bar: 'bg-danger', text: 'text-danger', badge: 'bg-danger/15 text-danger' },
  low: { label: 'Low stock', bar: 'bg-warn', text: 'text-warn', badge: 'bg-warn/15 text-warn' },
  ok: { label: 'In stock', bar: 'bg-ok', text: 'text-ok', badge: 'bg-ok/15 text-ok' },
}

export const severity = { out: 0, low: 1, ok: 2 }