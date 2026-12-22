import { Link, useLocation } from 'react-router-dom'
import { Plus, Settings } from 'lucide-react'
import { allItems } from './nav'
import { useUI } from '../../store/useUI'
import Logo from '../ui/Logo'
import ThemeToggle from '../ui/ThemeToggle'
import BranchSelect from './BranchSelect'
import NotificationMenu from './NotificationMenu'

export default function Topbar({ branch, setBranch }) {
  const { pathname } = useLocation()
  const page = allItems.find((n) => n.to === pathname)
  const openOrder = useUI((s) => s.openOrder)
  const showBranch = pathname !== '/settings'

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-[96rem] items-center gap-3 px-4 lg:h-[72px] lg:px-8">
        <div className="hidden shrink-0 sm:block lg:hidden">
          <Logo size={32} />
        </div>

        <div className="min-w-0">
          <h1 className="truncate font-display text-lg font-bold leading-tight tracking-tight lg:text-[22px]">
            {page?.label ?? 'Branch Hub'}
          </h1>
          {page?.desc && <p className="hidden truncate text-xs text-muted lg:block">{page.desc}</p>}
        </div>

        <div className="ml-auto flex min-w-0 items-center gap-2">
          {showBranch && <BranchSelect branch={branch} setBranch={setBranch} />}

          {/* Chhote phone par jagah kam hoti hai, wahan theme Settings mein hai */}
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>

          <NotificationMenu />

          {/* Mobile par Settings yahan se khulti hai */}
          <Link
            to="/settings"
            aria-label="Settings"
            className="grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-card text-muted transition-colors hover:text-ink lg:hidden"
          >
            <Settings size={18} />
          </Link>

          <button
            onClick={openOrder}
            aria-label="New order"
            className="flex h-10 shrink-0 items-center gap-2 rounded-lg bg-brand px-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 active:scale-95 sm:px-4"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">New order</span>
          </button>
        </div>
      </div>
    </header>
  )
}