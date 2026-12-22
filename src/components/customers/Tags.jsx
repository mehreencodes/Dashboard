import { isRepeat, isVip } from '../../utils/customers'

// Sirf VIP aur Repeat dikhte hain. Naye customers par koi badge nahi
export default function Tags({ customer }) {
  if (isVip(customer)) {
    return (
      <span className="shrink-0 rounded-full bg-warn/15 px-2 py-0.5 text-[11px] font-semibold text-warn">
        VIP
      </span>
    )
  }
  if (isRepeat(customer)) {
    return (
      <span className="shrink-0 rounded-full bg-ok/15 px-2 py-0.5 text-[11px] font-semibold text-ok">
        Repeat
      </span>
    )
  }
  return null
}