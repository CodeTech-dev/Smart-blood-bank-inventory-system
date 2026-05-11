import { Routes, Route } from 'react-router-dom'
import { Sidebar } from './components/sidebar'
import DashboardPage from './pages/Dashboard'
import BloodRecordsPage from './pages/BloodRecords'
import ForecastingPage from './pages/Forecasting'
import ReportsPage from './pages/Reports'
import SettingsPage from './pages/Settings'
import HelpPage from './pages/Help'
import LogoutPage from './pages/Logout'

function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        {children}
      </main>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout><DashboardPage /></MainLayout>} />
      <Route path="/blood-records" element={<MainLayout><BloodRecordsPage /></MainLayout>} />
      <Route path="/forecasting" element={<MainLayout><ForecastingPage /></MainLayout>} />
      <Route path="/reports" element={<MainLayout><ReportsPage /></MainLayout>} />
      <Route path="/settings" element={<MainLayout><SettingsPage /></MainLayout>} />
      <Route path="/help" element={<MainLayout><HelpPage /></MainLayout>} />
      <Route path="/logout" element={<MainLayout><LogoutPage /></MainLayout>} />
    </Routes>
  )
}
