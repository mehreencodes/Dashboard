import { useEffect, useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import BottomNav from './BottomNav'
import NewOrderDrawer from '../orders/NewOrderDrawer'
import Toast from '../ui/Toast'
import { useOrders } from '../../store/useOrders'
import { useStock } from '../../store/useStock'
import { useUI } from '../../store/useUI'
import { isOverdue } from '../../utils/format'
import { stockStatus } from '../../utils/stock'
import useNow from '../../hooks/useNow'

function Shell() {
  const [branch, setBranch] = useState('All')
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem('bh-collapsed') === '1'
    } catch {
      return false
    }
  })

  const orders = useOrders((s) => s.orders)
  const stock = useStock((s) => s.items)
  const now = useNow()

  const counts = useMemo(
    () => ({
      newOrders: orders.filter((o) => o.stage === 'new').length,
      overdue: orders.filter((o) => isOverdue(o, now)).length,
      lowStock: stock.filter((i) => stockStatus(i) !== 'ok').length,
    }),
    [orders, stock, now]
  )

  useEffect(() => {
    try {
      localStorage.setItem('bh-collapsed', collapsed ? '1' : '0')
    } catch {
      /* ignore */
    }
  }, [collapsed])

  return (
    <div className="flex min-h-screen">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} counts={counts} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar branch={branch} setBranch={setBranch} />
        <main className="mx-auto w-full max-w-[96rem] flex-1 p-4 pb-24 lg:p-8 lg:pb-8">
          <Outlet context={{ branch }} />
        </main>
      </div>
      <BottomNav counts={counts} />

      <NewOrderDrawer defaultBranch={branch} />
      <Toast />
    </div>
  )
}

export default function AppLayout() {
  const version = useUI((s) => s.branchVersion)
  return <Shell key={version} />
}