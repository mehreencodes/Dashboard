const pad = (n) => String(n).padStart(2, '0')

// Date → value for <input type="datetime-local">
export const toLocalInput = (d) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`

export const inHours = (h) => {
  const d = new Date(Date.now() + h * 36e5)
  d.setSeconds(0, 0)
  return d
}

export const atHour = (hour, dayOffset = 0) => {
  const d = new Date()
  d.setDate(d.getDate() + dayOffset)
  d.setHours(hour, 0, 0, 0)
  return d
}