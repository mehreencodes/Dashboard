import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { seedOrders } from '../data/orders'
import { localizeList } from '../data/branches'

const seed = () => localizeList(seedOrders())
const dayKey = () => new Date().toDateString()

export const useOrders = create(
  persist(
    (set, get) => ({
      orders: seed(),
      isDemo: true,
      seededOn: dayKey(),
      showHistory: true,

      moveOrder: (id, stage) =>
        set((s) => ({
          orders: s.orders.map((o) => (o.id === id ? { ...o, stage } : o)),
        })),

      addOrder: (order) => {
        const last = Math.max(...get().orders.map((o) => Number(o.id.replace('ORD-', ''))), 1000)
        const id = `ORD-${last + 1}`
        set((s) => ({ isDemo: false, orders: [{ ...order, id, stage: 'new' }, ...s.orders] }))
        return id
      },

      renameBranches: (map) =>
        set((s) => ({
          orders: s.orders.map((o) => ({ ...o, branch: map[o.branch] ?? o.branch })),
        })),

      resetDemo: () =>
        set({ orders: seed(), isDemo: true, seededOn: dayKey(), showHistory: true }),

      clearAll: () => set({ orders: [], isDemo: false, showHistory: false }),
    }),
    {
      name: 'bh-orders-v1',
      merge: (persisted, current) => {
        const saved = persisted ?? {}
        const merged = { ...current, ...saved }

        // Demo data purana ho jaye to naye din fresh time ke sath dobara ban jata hai,
        // warna sab orders "overdue" dikhne lagte hain. Real orders (isDemo: false) ko haath nahi lagta.
        const stale =
          saved.isDemo !== false && saved.seededOn !== dayKey() && (saved.orders?.length ?? 0) > 0

        return stale
          ? { ...merged, orders: seed(), isDemo: true, seededOn: dayKey(), showHistory: true }
          : merged
      },
    }
  )
)