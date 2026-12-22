import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import Overview from './pages/Overview'
import LiveBoard from './pages/LiveBoard'
import Stock from './pages/Stock'
import Branches from './pages/Branches'
import Customers from './pages/Customers'
import Settings from './pages/Settings'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Overview />} />
          <Route path="/board" element={<LiveBoard />} />
          <Route path="/today" element={<Navigate to="/" replace />} />
          <Route path="/stock" element={<Stock />} />
          <Route path="/branches" element={<Branches />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}