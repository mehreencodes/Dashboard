import { money } from '../../utils/format'
import { ago } from '../../utils/customers'
import Avatar from './Avatar'
import Tags from './Tags'

export const COLS = 'md:grid md:grid-cols-[minmax(0,1fr)_4.5rem_7rem_7rem_7rem] md:gap-4'

export function ListHeader() {
  return (
    <div className={`hidden border-b border-line px-4 py-2.5 text-xs font-medium text-muted ${COLS}`}>
      <span>Customer</span>
      <span>Orders</span>
      <span>Total spent</span>
      <span>Avg order</span>
      <span>Last order</span>
    </div>
  )
}

export default function CustomerRow({ customer, onOpen, now }) {
  const last = ago(customer.lastDate, now)

  return (
    <li>
      <button
        onClick={() => onOpen(customer.key)}
        className={`flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-bg/60 ${COLS}`}
      >
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <Avatar name={customer.name} />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="truncate text-sm font-semibold">{customer.name}</p>
              <Tags customer={customer} />
            </div>
            <p className="truncate text-xs text-muted">
              {customer.phone || 'No phone'}
              <span className="md:hidden">
                {' '}
                · {customer.count} order{customer.count === 1 ? '' : 's'} · {last}
              </span>
            </p>
          </div>
        </div>

        <span className="hidden text-sm md:block">{customer.count}</span>
        <span className="shrink-0 text-sm font-semibold">{money(customer.spend)}</span>
        <span className="hidden text-sm text-muted md:block">{money(customer.avg)}</span>
        <span className="hidden text-sm text-muted md:block">{last}</span>
      </button>
    </li>
  )
}