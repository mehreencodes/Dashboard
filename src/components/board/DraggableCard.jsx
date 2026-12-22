import { useDraggable } from '@dnd-kit/core'
import OrderCard from './OrderCard'

export default function DraggableCard({ order, onAdvance, onOpen }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({ id: order.id })

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      onClick={() => onOpen(order.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' && e.target === e.currentTarget) onOpen(order.id)
      }}
      className={`cursor-pointer rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-brand ${
        isDragging ? 'opacity-30' : ''
      }`}
    >
      <OrderCard order={order} onAdvance={onAdvance} />
    </div>
  )
}