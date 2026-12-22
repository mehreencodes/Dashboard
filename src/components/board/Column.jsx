import { useState } from 'react'
import { useDroppable } from '@dnd-kit/core'
import DraggableCard from './DraggableCard'

const LIMIT = 5

export default function Column({ stage, orders, visibleOnMobile, onAdvance, onOpen }) {
  const { setNodeRef, isOver } = useDroppable({ id: stage.key })
  const [showAll, setShowAll] = useState(false)

  const canCollapse = stage.key === 'delivered' && orders.length > LIMIT
  const shown = canCollapse && !showAll ? orders.slice(0, LIMIT) : orders

  return (
    <section
      ref={setNodeRef}
      className={`${
        visibleOnMobile ? 'flex' : 'hidden'
      } flex-col rounded-xl border p-2.5 transition-colors lg:flex lg:min-w-[16rem] lg:flex-1 ${
        isOver ? 'border-brand/60 bg-brand/5' : 'border-line bg-surface/50'
      }`}
    >
      <header className="mb-2.5 flex items-center justify-between px-1.5 pt-0.5">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <span className={`size-2 rounded-full ${stage.dot}`} />
          {stage.label}
        </h2>
        <span className="text-xs text-muted">{orders.length}</span>
      </header>

      <div className="min-h-20 flex-1 space-y-2.5 overflow-y-auto lg:max-h-[calc(100vh-14rem)]">
        {shown.length ? (
          shown.map((o) => <DraggableCard key={o.id} order={o} onAdvance={onAdvance} onOpen={onOpen} />)
        ) : (
          <div className="grid h-20 place-items-center rounded-lg border border-dashed border-line text-xs text-muted">
            No orders
          </div>
        )}

        {canCollapse && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="w-full rounded-lg py-2 text-xs font-semibold text-brand transition hover:bg-card"
          >
            {showAll ? 'Show less' : `Show ${orders.length - LIMIT} more`}
          </button>
        )}
      </div>
    </section>
  )
}