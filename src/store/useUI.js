import { create } from 'zustand'

export const useUI = create((set) => ({
  orderDrawer: false,
  openOrder: () => set({ orderDrawer: true }),
  closeOrder: () => set({ orderDrawer: false }),

  toast: null,
  showToast: (msg) => set({ toast: { id: Date.now(), msg } }),
  clearToast: () => set({ toast: null }),

  // Branch naam badalne par poori app ko refresh karne ke liye
  branchVersion: 0,
  bumpBranches: () => set((s) => ({ branchVersion: s.branchVersion + 1 })),
}))