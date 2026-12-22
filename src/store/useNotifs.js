import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useNotifs = create(
  persist(
    (set) => ({
      read: [],
      markOne: (id) => set((s) => (s.read.includes(id) ? s : { read: [...s.read, id] })),
      markAll: (ids) => set({ read: ids }),
    }),
    { name: 'bh-notifs-v1' }
  )
)