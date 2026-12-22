import { useId } from 'react'
import { scalePoints, smoothPath } from '../../utils/charts'

export default function Sparkline({ data, color = 'var(--color-brand)' }) {
  const uid = useId().replace(/:/g, '')
  const d = smoothPath(scalePoints(data, 100, 40, 4))

  return (
    <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="block h-10 w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`sp-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" style={{ stopColor: color, stopOpacity: 0.3 }} />
          <stop offset="100%" style={{ stopColor: color, stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      <path d={`${d} L100,40 L0,40 Z`} fill={`url(#sp-${uid})`} />
      <path
        d={d}
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        style={{ stroke: color }}
      />
    </svg>
  )
}