import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { seedStock } from '../data/stock'
import { localizeList } from '../data/branches'

const seed = () => localizeList(seedStock())

export const useStock = create(
  persist(
    (set) => ({
      items: seed(),

      addItem: (item) =>
        set((s) => ({ items: [{ ...item, id: `s${Date.now()}` }, ...s.items] })),

      restock: (id, amount) =>
        set((s) => ({
          items: s.items.map((i) => (i.id === id ? { ...i, qty: i.qty + amount } : i)),
        })),

      renameBranches: (map) =>
        set((s) => ({
          items: s.items.map((i) => ({ ...i, branch: map[i.branch] ?? i.branch })),
        })),

      resetStock: () => set({ items: seed() }),
      clearStock: () => set({ items: [] }),
    }),
    { name: 'bh-stock-v1' }
  )
)