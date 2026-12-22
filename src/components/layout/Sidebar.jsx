import { NavLink } from 'react-router-dom'
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import Logo from '../ui/Logo'
import { mainNav, settingsNav, toneClass } from './nav'

function Item({ item, collapsed, counts }) {
  const { to, label, icon: Icon, badge, tone = 'brand' } = item
  const count = badge ? counts[badge] : 0

  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        `group relative flex h-11 items-center rounded-xl text-sm font-medium transition-colors ${
          collapsed ? 'justify-center' : 'gap-3 px-2.5'
        } ${isActive ? 'bg-brand/10 text-ink' : 'text-muted hover:bg-card hover:text-ink'}`
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span className="absolute -left-3 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-brand" />
          )}

          <span
            className={`grid size-8 shrink-0 place-items-center rounded-lg transition-colors ${
              isActive ? 'bg-brand text-white' : 'group-hover:text-ink'
            }`}
          >
            <Icon size={17} />
          </span>

          {!collapsed && <span className="flex-1 truncate">{label}</span>}

          {count > 0 &&
            (collapsed ? (
              <span
                className={`absolute right-2 top-2 size-2 rounded-full ring-2 ring-surface ${toneClass[tone]}`}
              />
            ) : (
              <span
                className={`min-w-5 rounded-full px-1.5 py-0.5 text-center text-[11px] font-semibold ${toneClass[tone]}`}
              >
                {count}
              </span>
            ))}

          {collapsed && (
            <span className="pointer-events-none absolute left-full z-50 ml-3 whitespace-nowrap rounded-lg border border-line bg-card px-2.5 py-1.5 text-xs font-medium text-ink opacity-0 shadow-xl shadow-black/20 transition-opacity group-hover:opacity-100">
              {label}
              {count > 0 && <span className="ml-2 text-muted">({count})</span>}
            </span>
          )}
        </>
      )}
    </NavLink>
  )
}

export default function Sidebar({ collapsed, setCollapsed, counts }) {
  return (
    <aside
      className={`sticky top-0 hidden h-screen shrink-0 flex-col border-r border-line bg-surface transition-[width] duration-200 lg:flex ${
        collapsed ? 'w-[76px]' : 'w-64'
      }`}
    >
      {/* Brand */}
      <div
        className={`flex h-[72px] shrink-0 items-center border-b border-line ${
          collapsed ? 'justify-center' : 'gap-3 px-5'
        }`}
      >
        <Logo size={36} />
        {!collapsed && (
          <div className="min-w-0">
            <p className="font-display text-[15px] font-bold leading-tight tracking-tight">Branch Hub</p>
            <p className="text-[11px] text-muted">Orders control room</p>
          </div>
        )}
      </div>

      {/* Menu */}
      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {!collapsed && (
          <p className="px-2.5 pb-2 pt-3 text-[11px] font-semibold uppercase tracking-wider text-muted/70">
            Menu
          </p>
        )}
        {mainNav.map((item) => (
          <Item key={item.to} item={item} collapsed={collapsed} counts={counts} />
        ))}
      </nav>

      {/* Footer */}
      <div className="space-y-1 border-t border-line p-3">
        <Item item={settingsNav} collapsed={collapsed} counts={counts} />
        <button
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className={`flex h-11 w-full items-center rounded-xl text-sm text-muted transition-colors hover:bg-card hover:text-ink ${
            collapsed ? 'justify-center' : 'gap-3 px-2.5'
          }`}
        >
          <span className="grid size-8 shrink-0 place-items-center">
            {collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
          </span>
          {!collapsed && 'Collapse'}
        </button>
      </div>
    </aside>
  )
}