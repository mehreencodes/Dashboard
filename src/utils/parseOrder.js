import { BRANCHES } from '../data/branches'

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const PHONE = /(?:\+?92|0)\s?3\d{2}[\s-]?\d{7}/
const TIME = /\b(\d{1,2})(?::(\d{2}))?\s*(am|pm|baje|bje)\b/i
const DAY_AFTER = /\b(parson|parsoon)\b/i
const DAY_NEXT = /\b(kal|tomorrow|tmrw)\b/i
const DAY_TODAY = /\b(aaj|today)\b/i
const EVENING = /\b(shaam|sham|evening|raat|night|dopahar|afternoon)\b/i

const GREETING =
  /^(assalam|assalamu|salam|aoa|hi|hello|hey|dear|sir|madam|bhai|baji|thanks|thank|shukriya|jazak)/i

function looksLikeName(line) {
  if (GREETING.test(line)) return false
  if (!/^[A-Za-z][A-Za-z.' ]{1,40}$/.test(line)) return false
  const words = line.trim().split(/\s+/)
  return words.length >= 1 && words.length <= 4
}

const titleCase = (s) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())

function parseItem(line) {
  let m = line.match(/^(?:[-•*]\s*)?(\d+(?:\.\d+)?)\s*(kg|lbs?|pounds?)\s+(.+)$/i)
  if (m) return { qty: 1, name: `${m[3].trim()} (${m[1]} ${m[2].toLowerCase()})` }

  m = line.match(/^(?:[-•*]\s*)?(\d+(?:\.\d+)?)\s*(?:x|×)?\s+(.+)$/i)
  if (m) {
    const n = parseFloat(m[1])
    const rest = m[2].trim()
    if (/^\d+$/.test(rest)) return null

    const w = rest.match(/^(kg|lbs?|pounds?)\b\.?\s*(.+)$/i)
    if (w) return { qty: 1, name: `${w[2].trim()} (${n} ${w[1].toLowerCase()})` }

    const d = rest.match(/^(dozen|doz)\b\.?\s*(.+)$/i)
    if (d) return { qty: Math.max(1, Math.round(n)), name: `${d[2].trim()} (dozen)` }

    const c = rest.match(/^(pcs?|pieces?)\b\.?\s*(.+)$/i)
    if (c) return { qty: Math.max(1, Math.round(n)), name: c[2].trim() }

    return { qty: Math.max(1, Math.round(n)), name: rest }
  }

  m = line.match(/^(.+?)\s*(?:x|×)\s*(\d+)$/i)
  if (m) return { qty: Number(m[2]), name: m[1].trim() }

  return null
}

export function parseWhatsApp(text) {
  const out = { customer: '', phone: '', branch: '', items: [], note: '', urgent: false, due: null }
  let timeHit = null
  let dayOffset = null
  let guess = ''

  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)

  for (let line of lines) {
    // Name (explicit)
    const nm = line.match(/^(?:name|naam|customer)\s*[:\-]\s*(.+)$/i)
    if (nm) {
      out.customer = nm[1].trim()
      continue
    }

    // Phone
    const ph = line.match(PHONE)
    if (ph) {
      out.phone = ph[0].replace(/[\s-]/g, '')
      line = line
        .replace(ph[0], '')
        .replace(/^(?:phone|contact|number|mobile|no)\s*[:\-]?\s*/i, '')
        .trim()
      if (!line) continue
    }

    // Branch
    const br = BRANCHES.find(
      (b) => b !== 'All' && new RegExp(`\\b${escapeRe(b)}\\b`, 'i').test(line)
    )
    if (br) {
      out.branch = br
      line = line
        .replace(new RegExp(`\\b${escapeRe(br)}\\b`, 'i'), '')
        .replace(/^[\s:\-,]+|[\s:\-,]+$/g, '')
      if (line.length < 3) continue
    }

    // Urgent
    if (/\b(urgent|jaldi|asap)\b/i.test(line)) {
      out.urgent = true
      line = line.replace(/\b(urgent|jaldi|asap)\b/gi, '').trim()
      if (line.length < 3) continue
    }

    // Note
    const nt = line.match(/^(?:note|notes|msg|message)\s*[:\-]\s*(.+)$/i)
    if (nt) {
      out.note = nt[1].trim()
      continue
    }
    if (/^(write|likh)/i.test(line)) {
      out.note = line
      continue
    }

    // Day + time
    let consumed = false
    if (DAY_AFTER.test(line)) {
      dayOffset = 2
      consumed = true
    } else if (DAY_NEXT.test(line)) {
      dayOffset = 1
      consumed = true
    } else if (DAY_TODAY.test(line)) {
      dayOffset = 0
      consumed = true
    }

    const tm = line.match(TIME)
    if (tm) {
      let h = Number(tm[1])
      const min = Number(tm[2] || 0)
      const unit = tm[3].toLowerCase()
      if (h <= 23) {
        if (unit === 'pm' && h < 12) h += 12
        else if (unit === 'am' && h === 12) h = 0
        else if (unit !== 'am' && unit !== 'pm') {
          if (EVENING.test(line) && h < 12) h += 12
          else if (!/\b(subah|subha|morning)\b/i.test(line) && h < 8) h += 12
        }
        timeHit = { h, min }
        consumed = true
      }
    }

    if (consumed) {
      line = line
        .replace(TIME, '')
        .replace(DAY_AFTER, '')
        .replace(DAY_NEXT, '')
        .replace(DAY_TODAY, '')
        .replace(EVENING, '')
        .replace(/\b(subah|subha|morning|at|by|ko|tak|tk)\b/gi, '')
        .replace(/\s+/g, ' ')
        .trim()
      if (!/[a-z]{3,}/i.test(line)) continue
    }

    // Items (ya pehli plain line = customer ka naam)
    const item = parseItem(line)
    if (item) out.items.push(item)
    else if (!out.customer && !guess && !out.items.length && looksLikeName(line)) guess = line
  }

  if (!out.customer && guess) out.customer = titleCase(guess)

  if (timeHit || dayOffset !== null) {
    const d = new Date()
    d.setDate(d.getDate() + (dayOffset ?? 0))
    d.setHours(timeHit ? timeHit.h : 12, timeHit ? timeHit.min : 0, 0, 0)
    if (dayOffset === null && d.getTime() <= Date.now()) d.setDate(d.getDate() + 1)
    out.due = d
  }

  return out
}