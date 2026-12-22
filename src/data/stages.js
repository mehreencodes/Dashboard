import { Inbox, CheckCircle2, ChefHat, PackageCheck, Truck } from 'lucide-react'

export const STAGES = [
  { key: 'new', label: 'New', icon: Inbox, dot: 'bg-brand', text: 'text-brand', next: 'confirmed', action: 'Confirm' },
  { key: 'confirmed', label: 'Confirmed', icon: CheckCircle2, dot: 'bg-violet', text: 'text-violet', next: 'preparing', action: 'Start prep' },
  { key: 'preparing', label: 'Preparing', icon: ChefHat, dot: 'bg-warn', text: 'text-warn', next: 'ready', action: 'Mark ready' },
  { key: 'ready', label: 'Ready', icon: PackageCheck, dot: 'bg-cyan', text: 'text-cyan', next: 'delivered', action: 'Deliver' },
  { key: 'delivered', label: 'Delivered', icon: Truck, dot: 'bg-ok', text: 'text-ok', next: null, action: null },
]