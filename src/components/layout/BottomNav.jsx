import { NavLink } from 'react-router-dom'
import { mainNav, toneClass } from './nav'

export default function BottomNav({ counts }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      {mainNav.map(({ to, label, icon: Icon, badge, tone = 'brand' }) => {
        const count = badge ? counts[badge] : 0
        return (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `relative flex flex-col items-center gap-1 pb-2.5 pt-3 text-[11px] font-medium transition-colors ${
                isActive ? 'text-brand' : 'text-muted'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span className="absolute left-1/2 top-0 h-[3px] w-8 -translate-x-1/2 rounded-b-full bg-brand" />
                )}
                <span className="relative">
                  <Icon size={21} strokeWidth={isActive ? 2.2 : 1.8} />
                  {count > 0 && (
                    <span
                      className={`absolute -right-2.5 -top-1.5 grid min-w-4 place-items-center rounded-full px-1 text-[9px] font-bold ${toneClass[tone]}`}
                    >
                      {count}
                    </span>
                  )}
                </span>
                {label}
              </>
            )}
          </NavLink>
        )
      })}
    </nav>
  )
}