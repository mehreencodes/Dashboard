export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
export const SLOT_SHORT = ['9a', '11a', '1p', '3p', '5p', '7p', '9p']
export const SLOT_LABELS = [
  '9–11 AM',
  '11 AM–1 PM',
  '1–3 PM',
  '3–5 PM',
  '5–7 PM',
  '7–9 PM',
  '9–11 PM',
]

// Orders ko (din × 2-ghante ka slot) mai ginta hai
export function heatFromOrders(orders) {
  const m = DAYS.map(() => Array(7).fill(0))
  for (const o of orders) {
    const t = new Date(o.dueAt)
    const day = (t.getDay() + 6) % 7
    const slot = Math.min(6, Math.max(0, Math.floor((t.getHours() - 9) / 2)))
    m[day][slot] += 1
  }
  return m
}

export function peakOf(matrix) {
  let best = { d: 0, s: 0, v: 0 }
  matrix.forEach((row, d) =>
    row.forEach((v, s) => {
      if (v > best.v) best = { d, s, v }
    })
  )
  return best.v > 0 ? best : null
}

export const dayTotals = (matrix) => matrix.map((row) => row.reduce((a, b) => a + b, 0))