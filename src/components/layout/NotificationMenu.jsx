import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, CheckCheck } from 'lucide-react'
import useClickOutside from '../../hooks/useClickOutside'
import useNotifications from '../../hooks/useNotifications'

const dot = { danger: 'bg-danger', warn: 'bg-warn', brand: 'bg-brand' }
const metaText = { danger: 'text-danger', warn: 'text-warn', brand: 'text-muted' }

export default function NotificationMenu() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const navigate = useNavigate()
  useClickOutside(ref, () => setOpen(false))

  const { items, unread, isUnread, markOne, markAll } = useNotifications()

  const go = (n) => {
    markOne(n.id)
    setOpen(false)
    navigate(n.to)
  }

  return (
    <div ref={ref} className="relative" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <button
        onClick={() => setOpen(!open)}
        aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}
        aria-expanded={open}
        className="relative grid size-10 place-items-center rounded-lg border border-line bg-card text-muted transition hover:text-ink"
      >
        <Bell size={18} />
        {unread > 0 && (
          <span className="absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-danger px-1 text-[10px] font-bold text-white">
            {unread > 9 ? '9+' : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="animate-pop fixed left-4 right-4 top-[3.75rem] z-50 overflow-hidden rounded-xl border border-line bg-surface shadow-xl shadow-black/30 sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-2 sm:w-96">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <p className="text-sm font-semibold">
              Notifications
              {unread > 0 && <span className="ml-2 text-xs font-normal text-muted">{unread} unread</span>}
            </p>
            <button
              onClick={markAll}
              disabled={unread === 0}
              className="flex items-center gap-1 text-xs font-semibold text-brand transition hover:underline disabled:opacity-40 disabled:hover:no-underline"
            >
              <CheckCheck size={14} /> Mark all read
            </button>
          </div>

          {items.length ? (
            <ul className="max-h-[min(26rem,calc(100dvh-10rem))] divide-y divide-line overflow-y-auto overscroll-contain">
              {items.map((n) => {
                const unreadItem = isUnread(n.id)
                return (
                  <li key={n.id}>
                    <button
                      onClick={() => go(n)}
                      className={`flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-bg/60 ${
                        unreadItem ? 'bg-brand/5' : ''
                      }`}
                    >
                      <span
                        className={`mt-1.5 size-2 shrink-0 rounded-full ${unreadItem ? dot[n.tone] : 'bg-line'}`}
                      />
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block truncate text-sm ${unreadItem ? 'font-semibold' : 'font-medium text-muted'}`}
                        >
                          {n.title}
                        </span>
                        <span className="block truncate text-xs text-muted">{n.text}</span>
                      </span>
                      <span className={`shrink-0 pt-0.5 text-xs font-semibold ${metaText[n.tone]}`}>
                        {n.meta}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          ) : (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-medium">You&apos;re all caught up</p>
              <p className="mt-1 text-xs text-muted">Alerts appear here when something needs attention.</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}