import { useRef, useState } from 'react'
import { ChevronDown, Check, Store } from 'lucide-react'
import { BRANCHES } from '../../data/branches'
import useClickOutside from '../../hooks/useClickOutside'

export default function BranchSelect({ branch, setBranch }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  useClickOutside(ref, () => setOpen(false))

  const label = (b) => (b === 'All' ? 'All branches' : b)

  return (
    <div
      ref={ref}
      className="relative min-w-0"
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <button
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex h-10 max-w-full items-center gap-2 rounded-lg border border-line bg-card px-3 text-sm font-medium transition hover:border-brand/50"
      >
        <Store size={16} className="shrink-0 text-muted" />
        <span className="truncate">{label(branch)}</span>
        <ChevronDown
          size={16}
          className={`shrink-0 text-muted transition ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="animate-pop absolute right-0 z-50 mt-2 w-56 rounded-xl border border-line bg-surface p-1 shadow-xl shadow-black/30"
        >
          {BRANCHES.map((b) => (
            <li key={b}>
              <button
                role="option"
                aria-selected={b === branch}
                onClick={() => {
                  setBranch(b)
                  setOpen(false)
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                  b === branch ? 'bg-brand/15 text-ink' : 'text-muted hover:bg-card hover:text-ink'
                }`}
              >
                <span className="truncate">{label(b)}</span>
                {b === branch && <Check size={15} className="shrink-0 text-brand" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}