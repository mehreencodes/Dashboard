import { initials } from '../../utils/customers'

export default function Avatar({ name, size = 'size-10', text = 'text-sm' }) {
  return (
    <span
      className={`grid ${size} ${text} shrink-0 place-items-center rounded-full bg-brand/15 font-semibold text-brand`}
    >
      {initials(name)}
    </span>
  )
}