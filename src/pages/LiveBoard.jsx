import { useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { Inbox } from 'lucide-react'
import {
  DndContext,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  pointerWithin,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { useOrders } from '../store/useOrders'
import { useUI } from '../store/useUI'
import { STAGES } from '../data/stages'
import { isOverdue } from '../utils/format'
import useNow from '../hooks/useNow'
import BoardToolbar from '../components/board/BoardToolbar'
import Column from '../components/board/Column'
import OrderCard from '../components/board/OrderCard'
import OrderDrawer from '../components/board/OrderDrawer'

export default function LiveBoard() {
  const { branch } = useOutletContext()
  const orders = useOrders((s) => s.orders)
  const moveOrder = useOrders((s) => s.moveOrder)
  const openNew = useUI((s) => s.openOrder)
  const now = useNow()

  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [mobileStage, setMobileStage] = useState('new')
  const [activeId, setActiveId] = useState(null)
  const [openId, setOpenId] = useState(null)

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 220, tolerance: 8 } })
  )

  const scoped = useMemo(
    () => orders.filter((o) => branch === 'All' || o.branch === branch),
    [orders, branch]
  )

  const counts = useMemo(
    () => ({
      all: scoped.length,
      urgent: scoped.filter((o) => o.urgent && o.stage !== 'delivered').length,
      overdue: scoped.filter((o) => isOverdue(o, now)).length,
    }),
    [scoped, now]
  )

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return scoped.filter((o) => {
      if (filter === 'urgent' && !(o.urgent && o.stage !== 'delivered')) return false
      if (filter === 'overdue' && !isOverdue(o, now)) return false
      if (q) {
        const hay = `${o.customer} ${o.id} ${o.items.map((i) => i.name).join(' ')}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [scoped, filter, query, now])

  const columns = STAGES.map((stage) => ({
    stage,
    items: visible
      .filter((o) => o.stage === stage.key)
      .sort((a, b) =>
        stage.key === 'delivered'
          ? new Date(b.dueAt) - new Date(a.dueAt)
          : new Date(a.dueAt) - new Date(b.dueAt)
      ),
  }))

  const advance = (order) => {
    const next = STAGES.find((s) => s.key === order.stage)?.next
    if (next) moveOrder(order.id, next)
  }

  const activeOrder = orders.find((o) => o.id === activeId)
  const openOrder = orders.find((o) => o.id === openId)

  const handleDragEnd = ({ active, over }) => {
    setActiveId(null)
    if (!over) return
    const order = orders.find((o) => o.id === active.id)
    if (order && order.stage !== over.id) moveOrder(order.id, over.id)
  }

  if (!scoped.length) {
    return (
      <div className="grid place-items-center rounded-xl border border-dashed border-line px-6 py-20 text-center">
        <span className="grid size-12 place-items-center rounded-xl bg-brand/15 text-brand">
          <Inbox size={22} />
        </span>
        <p className="mt-4 font-semibold">No orders yet</p>
        <p className="mt-1 max-w-xs text-sm text-muted">
          Add your first order and it will appear here, ready to move through each stage.
        </p>
        <button
          onClick={openNew}
          className="mt-5 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
        >
          New order
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <BoardToolbar
        filter={filter}
        setFilter={setFilter}
        counts={counts}
        query={query}
        setQuery={setQuery}
      />

      {/* Mobile: stage tabs */}
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:hidden">
        {columns.map(({ stage, items }) => (
          <button
            key={stage.key}
            onClick={() => setMobileStage(stage.key)}
            className={`flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
              mobileStage === stage.key
                ? 'border-transparent bg-brand text-white'
                : 'border-line bg-card text-muted'
            }`}
          >
            {stage.label}
            <span className="text-xs opacity-80">{items.length}</span>
          </button>
        ))}
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={pointerWithin}
        onDragStart={(e) => setActiveId(e.active.id)}
        onDragEnd={handleDragEnd}
        onDragCancel={() => setActiveId(null)}
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:overflow-x-auto lg:pb-2">
          {columns.map(({ stage, items }) => (
            <Column
              key={stage.key}
              stage={stage}
              orders={items}
              visibleOnMobile={mobileStage === stage.key}
              onAdvance={advance}
              onOpen={setOpenId}
            />
          ))}
        </div>

        <DragOverlay dropAnimation={{ duration: 180 }}>
          {activeOrder ? <OrderCard order={activeOrder} overlay /> : null}
        </DragOverlay>
      </DndContext>

      {openOrder && (
        <OrderDrawer order={openOrder} onClose={() => setOpenId(null)} onMove={moveOrder} />
      )}
    </div>
  )
}