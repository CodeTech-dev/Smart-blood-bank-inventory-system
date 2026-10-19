import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { Sidebar } from './components/sidebar'
import { isLoggedIn } from './services/authApi'
import DashboardPage from './pages/Dashboard'
import BloodRecordsPage from './pages/BloodRecords'
import ForecastingPage from './pages/Forecasting'
import ReportsPage from './pages/Reports'
import SettingsPage from './pages/Settings'
import NotificationsPage from './pages/Notifications'
// import HelpPage from './pages/Help'
import LogoutPage from './pages/Logout'
import LoginPage from './pages/Login'
import RegisterPage from './pages/Register'
import ForgotPasswordPage from "./pages/ForgotPassword"
import ResetPasswordPage from "./pages/ResetPassword"

function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 ml-[260px] min-w-0 p-8">
        {children}
      </main>
    </div> 
  )
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />
  }
  return <>{children}</>
}

function AuthRoute({ children }: { children: React.ReactNode }) {
  if (isLoggedIn()) {
    return <Navigate to="/" replace />
  }
  return <>{children}</>
}

export default function App() {
  return (
    <>
      <Routes>
      <Route path="/login" element={<AuthRoute><LoginPage /></AuthRoute>} />
      <Route path="/register" element={<AuthRoute><RegisterPage /></AuthRoute>} />

      <Route path="/" element={<ProtectedRoute><MainLayout><DashboardPage /></MainLayout></ProtectedRoute>} />
      <Route path="/blood-records" element={<ProtectedRoute><MainLayout><BloodRecordsPage /></MainLayout></ProtectedRoute>} />
      <Route path="/forecasting" element={<ProtectedRoute><MainLayout><ForecastingPage /></MainLayout></ProtectedRoute>} />
      <Route path="/reports" element={<ProtectedRoute><MainLayout><ReportsPage /></MainLayout></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><MainLayout><SettingsPage /></MainLayout></ProtectedRoute>} />
      <Route path="/notifications" element={<ProtectedRoute><MainLayout><NotificationsPage /></MainLayout></ProtectedRoute>} />
      {/* <Route path="/help" element={<ProtectedRoute><MainLayout><HelpPage /></MainLayout></ProtectedRoute>} /> */}
      <Route path="/forgot-password" element={<AuthRoute><ForgotPasswordPage /></AuthRoute>} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/logout" element={<ProtectedRoute><MainLayout><LogoutPage /></MainLayout></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster />
    </>
  )
}
