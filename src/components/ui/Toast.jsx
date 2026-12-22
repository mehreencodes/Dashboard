import { useEffect } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { useUI } from '../../store/useUI'

export default function Toast() {
  const toast = useUI((s) => s.toast)
  const clear = useUI((s) => s.clearToast)

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(clear, 3200)
    return () => clearTimeout(t)
  }, [toast, clear])

  if (!toast) return null

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4 lg:bottom-8">
      <div
        key={toast.id}
        role="status"
        className="animate-pop pointer-events-auto flex items-center gap-2.5 rounded-xl border border-line bg-card px-4 py-3 text-sm font-medium shadow-2xl shadow-black/40"
      >
        <CheckCircle2 size={18} className="shrink-0 text-ok" />
        {toast.msg}
      </div>
    </div>
  )
}