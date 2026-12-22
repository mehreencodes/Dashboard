import { useEffect, useRef, useState } from 'react'
import {
  X, Plus, Trash2, Flame, Sparkles, ClipboardPaste,
  MessageCircle, Store, Phone, Cake,
} from 'lucide-react'
import { useUI } from '../../store/useUI'
import { useOrders } from '../../store/useOrders'
import { BRANCHES } from '../../data/branches'
import { money } from '../../utils/format'
import { parseWhatsApp } from '../../utils/parseOrder'
import { toLocalInput, inHours, atHour } from '../../utils/dates'

const TYPES = [
  { key: 'WhatsApp', icon: MessageCircle },
  { key: 'Walk-in', icon: Store },
  { key: 'Phone', icon: Phone },
  { key: 'Custom cake', icon: Cake },
]

const DUE_CHIPS = [
  { label: 'In 1 hour', get: () => inHours(1) },
  { label: 'In 3 hours', get: () => inHours(3) },
  { label: 'Today 6 PM', get: () => atHour(18) },
  { label: 'Tomorrow 12 PM', get: () => atHour(12, 1) },
]

const field =
  'w-full rounded-xl border border-line bg-bg px-3.5 py-2.5 text-base text-ink outline-none placeholder:text-muted/70 focus:border-brand/70 focus:ring-2 focus:ring-brand/20 sm:text-sm'

let uid = 0
const newItem = (o = {}) => ({ id: ++uid, qty: 1, name: '', price: '', ...o })

function Section({ label, error, children }) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-semibold text-muted">{label}</p>
      {children}
      {error && (
        <p data-error="true" className="mt-1 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

function Sheet({ defaultBranch }) {
  const closeOrder = useUI((s) => s.closeOrder)
  const showToast = useUI((s) => s.showToast)
  const addOrder = useOrders((s) => s.addOrder)
  const bodyRef = useRef(null)

  const [form, setForm] = useState({
    customer: '',
    phone: '',
    branch: defaultBranch !== 'All' ? defaultBranch : '',
    type: 'WhatsApp',
    due: '',
    urgent: false,
    note: '',
  })
  const [items, setItems] = useState([newItem()])
  const [paste, setPaste] = useState('')
  const [hint, setHint] = useState(null)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && closeOrder()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [closeOrder])

  const set = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const updateItem = (id, patch) => {
    setItems((list) => list.map((i) => (i.id === id ? { ...i, ...patch } : i)))
    setErrors((e) => ({ ...e, items: undefined }))
  }

  const removeItem = (id) =>
    setItems((list) => (list.length === 1 ? [newItem()] : list.filter((i) => i.id !== id)))

  const total = items.reduce((s, i) => s + (Number(i.qty) || 0) * (Number(i.price) || 0), 0)

  const autofill = () => {
    const r = parseWhatsApp(paste)

    setForm((f) => ({
      ...f,
      customer: r.customer || f.customer,
      phone: r.phone || f.phone,
      branch: r.branch || f.branch,
      due: r.due ? toLocalInput(r.due) : f.due,
      urgent: r.urgent || f.urgent,
      note: r.note || f.note,
    }))
    if (r.items.length) setItems(r.items.map((i) => newItem(i)))

    const bits = []
    if (r.customer) bits.push('name')
    if (r.phone) bits.push('phone')
    if (r.branch) bits.push('branch')
    if (r.items.length) bits.push(`${r.items.length} item${r.items.length > 1 ? 's' : ''}`)
    if (r.due) bits.push('due time')
    if (r.urgent) bits.push('urgent')
    if (r.note) bits.push('note')

    setHint(
      bits.length
        ? { ok: true, text: `Filled: ${bits.join(', ')}. Please check before saving.` }
        : { ok: false, text: "Couldn't find any details. Please fill the form manually." }
    )
    setErrors({})
  }

  const submit = (e) => {
    e.preventDefault()
    const valid = items.filter((i) => i.name.trim())
    const err = {}
    if (!form.customer.trim()) err.customer = 'Customer name is required'
    if (!form.branch) err.branch = 'Select a branch'
    if (!valid.length) err.items = 'Add at least one item'
    if (!form.due) err.due = 'Select a delivery date and time'

    setErrors(err)
    if (Object.keys(err).length) {
      requestAnimationFrame(() =>
        bodyRef.current
          ?.querySelector('[data-error="true"]')
          ?.scrollIntoView({ block: 'center', behavior: 'smooth' })
      )
      return
    }

    const id = addOrder({
      customer: form.customer.trim(),
      phone: form.phone.trim(),
      branch: form.branch,
      type: form.type,
      dueAt: new Date(form.due).toISOString(),
      items: valid.map((i) => ({ qty: Number(i.qty) || 1, name: i.name.trim() })),
      total,
      urgent: form.urgent,
      note: form.note.trim(),
    })

    closeOrder()
    showToast(`Order ${id.replace('ORD-', '#')} added to ${form.branch}`)
  }

  const chips = DUE_CHIPS.map((c) => ({ ...c, date: c.get() })).filter((c) => c.date > new Date())

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="New order">
      <button
        type="button"
        aria-label="Close"
        onClick={closeOrder}
        className="animate-fade absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      <div className="animate-sheet fixed inset-x-0 bottom-0 flex max-h-[92dvh] flex-col rounded-t-3xl border border-line bg-surface shadow-2xl shadow-black/50 lg:inset-y-0 lg:left-auto lg:right-0 lg:max-h-none lg:w-[30rem] lg:rounded-none lg:rounded-l-3xl lg:border-y-0 lg:border-r-0">
        {/* Header */}
        <div className="shrink-0 border-b border-line px-5 pb-3 pt-2 lg:pt-4">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-line lg:hidden" />
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold leading-tight">New order</h2>
              <p className="text-xs text-muted">Paste a WhatsApp message or fill it in</p>
            </div>
            <button
              type="button"
              onClick={closeOrder}
              aria-label="Close"
              className="grid size-9 place-items-center rounded-xl border border-line text-muted transition hover:text-ink"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
          <div ref={bodyRef} className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain p-5">
            {/* WhatsApp paste */}
            <div className="rounded-2xl border border-dashed border-brand/40 bg-brand/5 p-3.5">
              <p className="mb-2 flex items-center gap-2 text-sm font-semibold">
                <ClipboardPaste size={16} className="text-brand" />
                Paste WhatsApp message
              </p>
              <textarea
                value={paste}
                onChange={(e) => setPaste(e.target.value)}
                rows={4}
                placeholder={'Ayesha Khan\n0300 1234567\n2 chocolate cake\n6 cupcakes\nkal shaam 5 baje'}
                className={`${field} resize-none`}
              />
              <div className="mt-2.5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={autofill}
                  disabled={!paste.trim()}
                  className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-brand to-violet px-3.5 py-2 text-sm font-semibold text-white transition hover:opacity-90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Sparkles size={15} /> Auto-fill
                </button>
                {paste && (
                  <button
                    type="button"
                    onClick={() => {
                      setPaste('')
                      setHint(null)
                    }}
                    className="rounded-lg px-3 py-2 text-sm text-muted hover:text-ink"
                  >
                    Clear
                  </button>
                )}
              </div>
              {hint && (
                <p className={`mt-2.5 text-xs ${hint.ok ? 'text-ok' : 'text-warn'}`}>{hint.text}</p>
              )}
            </div>

            {/* Customer */}
            <div className="grid gap-4 sm:grid-cols-2">
              <Section label="Customer name *" error={errors.customer}>
                <input
                  value={form.customer}
                  onChange={(e) => set('customer', e.target.value)}
                  placeholder="e.g. Ayesha Khan"
                  className={field}
                />
              </Section>
              <Section label="Phone (optional)">
                <input
                  value={form.phone}
                  onChange={(e) => set('phone', e.target.value)}
                  inputMode="tel"
                  placeholder="03XX XXXXXXX"
                  className={field}
                />
              </Section>
            </div>

            {/* Branch */}
            <Section label="Branch *" error={errors.branch}>
              <div className="grid grid-cols-2 gap-2">
                {BRANCHES.filter((b) => b !== 'All').map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => set('branch', b)}
                    className={`truncate rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                      form.branch === b
                        ? 'border-brand/60 bg-brand/15 text-ink'
                        : 'border-line bg-bg text-muted hover:text-ink'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </Section>

            {/* Source */}
            <Section label="Order source">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {TYPES.map(({ key, icon: Icon }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => set('type', key)}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2.5 text-xs font-medium transition ${
                      form.type === key
                        ? 'border-brand/60 bg-brand/15 text-ink'
                        : 'border-line bg-bg text-muted hover:text-ink'
                    }`}
                  >
                    <Icon size={14} />
                    {key}
                  </button>
                ))}
              </div>
            </Section>

            {/* Items */}
            <Section label="Items *" error={errors.items}>
              <div className="space-y-2.5">
                {items.map((it) => (
                  <div
                    key={it.id}
                    className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-card p-2.5 sm:flex-nowrap"
                  >
                    <input
                      value={it.name}
                      onChange={(e) => updateItem(it.id, { name: e.target.value })}
                      placeholder="Item name"
                      className={`${field} order-1 min-w-0 flex-1 basis-[calc(100%-2.75rem)] sm:order-2 sm:basis-0`}
                    />
                    <button
                      type="button"
                      onClick={() => removeItem(it.id)}
                      aria-label="Remove item"
                      className="order-2 grid size-10 shrink-0 place-items-center rounded-lg text-muted transition hover:bg-danger/10 hover:text-danger sm:order-4"
                    >
                      <Trash2 size={16} />
                    </button>
                    <input
                      type="number"
                      min="1"
                      inputMode="numeric"
                      value={it.qty}
                      onChange={(e) => updateItem(it.id, { qty: e.target.value })}
                      placeholder="Qty"
                      aria-label="Quantity"
                      className={`${field} order-3 w-24 sm:order-1 sm:w-16`}
                    />
                    <input
                      type="number"
                      min="0"
                      inputMode="decimal"
                      value={it.price}
                      onChange={(e) => updateItem(it.id, { price: e.target.value })}
                      placeholder="Price (Rs)"
                      aria-label="Price per item"
                      className={`${field} order-4 min-w-0 flex-1 sm:order-3 sm:w-28 sm:flex-none`}
                    />
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setItems((l) => [...l, newItem()])}
                className="mt-2.5 flex items-center gap-1.5 text-sm font-semibold text-cyan hover:underline"
              >
                <Plus size={16} /> Add item
              </button>
            </Section>

            {/* Due */}
            <Section label="Delivery / pickup time *" error={errors.due}>
              <div className="mb-2.5 flex flex-wrap gap-2">
                {chips.map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    onClick={() => set('due', toLocalInput(c.date))}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                      form.due === toLocalInput(c.date)
                        ? 'border-brand/60 bg-brand/15 text-ink'
                        : 'border-line bg-bg text-muted hover:text-ink'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
              <input
                type="datetime-local"
                value={form.due}
                onChange={(e) => set('due', e.target.value)}
                className={field}
              />
            </Section>

            {/* Urgent */}
            <button
              type="button"
              onClick={() => set('urgent', !form.urgent)}
              aria-pressed={form.urgent}
              className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
                form.urgent ? 'border-danger/50 bg-danger/10' : 'border-line bg-card'
              }`}
            >
              <span className="flex items-center gap-3">
                <Flame size={18} className={form.urgent ? 'text-danger' : 'text-muted'} />
                <span>
                  <span className="block text-sm font-semibold">Mark as urgent</span>
                  <span className="block text-xs text-muted">Shows a red badge on the board</span>
                </span>
              </span>
              <span
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                  form.urgent ? 'bg-danger' : 'bg-line'
                }`}
              >
                <span
                  className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-all ${
                    form.urgent ? 'left-[22px]' : 'left-0.5'
                  }`}
                />
              </span>
            </button>

            {/* Note */}
            <Section label="Note (optional)">
              <textarea
                value={form.note}
                onChange={(e) => set('note', e.target.value)}
                rows={2}
                placeholder='e.g. Write "Happy Birthday Sara" in pink'
                className={`${field} resize-none`}
              />
            </Section>
          </div>

          {/* Footer */}
          <div className="shrink-0 border-t border-line bg-surface p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            <div className="flex items-center gap-3">
              <div className="min-w-0">
                <p className="text-xs text-muted">Total</p>
                <p className="truncate text-xl font-bold">{money(total)}</p>
              </div>
              <button
                type="submit"
                className="ml-auto rounded-xl bg-gradient-to-r from-brand to-violet px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:opacity-90 active:scale-95"
              >
                Create order
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function NewOrderDrawer({ defaultBranch }) {
  const open = useUI((s) => s.orderDrawer)
  if (!open) return null
  return <Sheet defaultBranch={defaultBranch} />
}