import { LayoutDashboard, Columns3, Package, Users, Store, Settings } from 'lucide-react'

export const mainNav = [
  { to: '/', label: 'Overview', desc: 'Your business at a glance', icon: LayoutDashboard },
  {
    to: '/board',
    label: 'Orders',
    desc: 'Move every order from new to delivered',
    icon: Columns3,
    badge: 'newOrders',
    tone: 'brand',
  },
  {
    to: '/stock',
    label: 'Stock',
    desc: 'Ingredients and packaging levels',
    icon: Package,
    badge: 'lowStock',
    tone: 'warn',
  },
  { to: '/customers', label: 'Customers', desc: 'Everyone who has ordered from you', icon: Users },
  { to: '/branches', label: 'Branches', desc: 'Compare branches and busy hours', icon: Store },
]

export const settingsNav = {
  to: '/settings',
  label: 'Settings',
  desc: 'Branch names, theme and data',
  icon: Settings,
}

export const allItems = [...mainNav, settingsNav]

export const toneClass = {
  brand: 'bg-brand text-white',
  warn: 'bg-warn text-black',
  danger: 'bg-danger text-white',
}