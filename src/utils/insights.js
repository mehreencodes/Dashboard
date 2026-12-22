export const dayStart = (t, offset = 0) => {
  const d = new Date(t)
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() + offset)
  return d.getTime()
}

export const lastDays = (now, n = 7) => Array.from({ length: n }, (_, i) => dayStart(now, -(n - 1 - i)))

// Har din ke orders par fn lagata hai (due date ke hisaab se)
export function perDay(orders, days, fn) {
  const map = new Map(days.map((d) => [d, []]))
  for (const o of orders) {
    const k = dayStart(o.dueAt)
    if (map.has(k)) map.get(k).push(o)
  }
  return days.map((d) => fn(map.get(d)))
}

export const SLOT_LABELS = ['9am', '11am', '1pm', '3pm', '5pm', '7pm', '9pm']

// Ek din ke orders ko 2-ghante ke 7 slots mai baantta hai
export function hourSlots(orders, dayTs) {
  const slots = Array(7).fill(0)
  for (const o of orders) {
    const t = new Date(o.dueAt)
    if (dayStart(t) !== dayTs) continue
    const i = Math.min(6, Math.max(0, Math.floor((t.getHours() - 9) / 2)))
    slots[i] += 1
  }
  return slots
}

// Mon → Sun
export function weekdayCounts(orders) {
  const out = Array(7).fill(0)
  for (const o of orders) out[(new Date(o.dueAt).getDay() + 6) % 7] += 1
  return out
}

export function topItems(orders, n = 6) {
  const map = new Map()
  for (const o of orders) {
    for (const it of o.items) {
      const name = it.name.replace(/\s*\([^)]*\)\s*$/, '').trim()
      if (!name) continue
      const key = name.toLowerCase()
      const cur = map.get(key) ?? { name, sold: 0 }
      cur.sold += Number(it.qty) || 1
      map.set(key, cur)
    }
  }
  return [...map.values()].sort((a, b) => b.sold - a.sold).slice(0, n)
}