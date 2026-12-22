export default function Logo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-label="Branch Hub logo">
      <defs>
        <linearGradient id="bh-g" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22d3ee" />
          <stop offset="0.55" stopColor="#3b6cff" />
          <stop offset="1" stopColor="#7c5cff" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill="url(#bh-g)" />
      <g stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity=".9">
        <path d="M24 24 13 14M24 24l11-10M24 24v13" />
      </g>
      <circle cx="24" cy="24" r="5" fill="#fff" />
      <circle cx="13" cy="14" r="3.4" fill="#fff" />
      <circle cx="35" cy="14" r="3.4" fill="#fff" />
      <circle cx="24" cy="37" r="3.4" fill="#fff" />
    </svg>
  )
}