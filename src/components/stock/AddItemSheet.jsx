import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { useStock } from '../../store/useStock'
import { useUI } from '../../store/useUI'
import { BRANCHES } from '../../data/branches'
import { CATEGORIES } from '../../data/stock'

const UNITS = ['kg', 'g', 'L', 'pcs', 'packs', 'trays', 'boxes']

const field =
  'w-full rounded-lg border border-line bg-bg px-3.5 py-2.5 text-base text-ink outline-none placeholder:text-muted/70 focus:border-brand/70 focus:ring-2 focus:ring-brand/20 sm:text-sm'

// Restock ke quick buttons ke liye aasaan step (max ka ~1/5)
const niceStep = (max) => {
  const raw = max / 5
  return [1, 2, 5, 10, 20, 25, 50, 100, 200, 500, 1000].find((s) => s >= raw) ?? 1000
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-muted">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  )
}

export default function AddItemSheet({ defaultBranch, onClose }) {
  const addItem = useStock((s) => s.addItem)
  const showToast = useUI((s) => s.showToast)

  const [f, setF] = useState({
    name: '',
    category: CATEGORIES[0],
    branch: defaultBranch !== 'All' ? defaultBranch : BRANCHES[1],
    unit: 'kg',
    qty: '',
    min: '',
    max: '',
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  const set = (k, v) => {
    setF((x) => ({ ...x, [k]: v }))
    setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const qty = Number(f.qty)
    const min = Number(f.min)
    const max = Number(f.max)
    const err = {}

    if (!f.name.trim()) err.name = 'Item name is required'
    if (f.qty === '' || qty < 0) err.qty = 'Enter the current quantity'
    if (f.min === '' || min < 0) err.min = 'Enter a minimum level'
    if (f.max === '' || max <= 0) err.max = 'Enter a maximum level'
    else if (max < min) err.max = 'Must be at least the minimum'

    setErrors(err)
    if (Object.keys(err).length) return

    addItem({
      name: f.name.trim(),
      category: f.category,
      branch: f.branch,
      unit: f.unit.trim() || 'pcs',
      qty,
      min,
      max,
      step: niceStep(max),
    })
    showToast(`${f.name.trim()} added to ${f.branch}`)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Add stock item">
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="animate-fade absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      <div className="animate-sheet fixed inset-x-0 bottom-0 flex max-h-[92dvh] flex-col rounded-t-2xl border border-line bg-surface shadow-2xl shadow-black/50 lg:inset-y-0 lg:left-auto lg:right-0 lg:max-h-none lg:w-[26rem] lg:rounded-none lg:rounded-l-2xl lg:border-y-0 lg:border-r-0">
        <div className="shrink-0 border-b border-line px-5 pb-3 pt-2 lg:pt-4">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-line lg:hidden" />
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold leading-tight">Add stock item</h2>
              <p className="text-xs text-muted">Track a new ingredient or packaging item</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="grid size-9 place-items-center rounded-lg border border-line text-muted transition hover:text-ink"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-5">
            <Field label="Item name *" error={errors.name}>
              <input
                value={f.name}
                onChange={(e) => set('name', e.target.value)}
                placeholder="e.g. Fresh Cream"
                className={field}
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Category">
                <select
                  value={f.category}
                  onChange={(e) => set('category', e.target.value)}
                  className={field}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </Field>
              <Field label="Branch">
                <select value={f.branch} onChange={(e) => set('branch', e.target.value)} className={field}>
                  {BRANCHES.filter((b) => b !== 'All').map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Unit">
              <input
                value={f.unit}
                onChange={(e) => set('unit', e.target.value)}
                list="stock-units"
                placeholder="kg, L, pcs..."
                className={field}
              />
              <datalist id="stock-units">
                {UNITS.map((u) => (
                  <option key={u} value={u} />
                ))}
              </datalist>
            </Field>

            <div className="grid grid-cols-3 gap-3">
              <Field label="In stock *" error={errors.qty}>
                <input
                  type="number"
                  min="0"
                  inputMode="decimal"
                  value={f.qty}
                  onChange={(e) => set('qty', e.target.value)}
                  className={field}
                />
              </Field>
              <Field label="Minimum *" error={errors.min}>
                <input
                  type="number"
                  min="0"
                  inputMode="decimal"
                  value={f.min}
                  onChange={(e) => set('min', e.target.value)}
                  className={field}
                />
              </Field>
              <Field label="Maximum *" error={errors.max}>
                <input
                  type="number"
                  min="1"
                  inputMode="decimal"
                  value={f.max}
                  onChange={(e) => set('max', e.target.value)}
                  className={field}
                />
              </Field>
            </div>

            <p className="text-xs text-muted">
              You&apos;ll get a low stock alert when the quantity drops to the minimum level.
            </p>
          </div>

          <div className="shrink-0 border-t border-line p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            <button
              type="submit"
              className="w-full rounded-lg bg-brand py-3 text-sm font-semibold text-white transition hover:opacity-90 active:scale-[0.99]"
            >
              Add item
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}