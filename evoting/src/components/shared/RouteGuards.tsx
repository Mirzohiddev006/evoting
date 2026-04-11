import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'

export function ProtectedRoute() {
  const { hasHydrated, isAuthenticated } = useAuthStore()
  if (!hasHydrated) return null
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <Outlet />
}

export function AdminRoute() {
  const { hasHydrated, isAuthenticated, user } = useAuthStore()
  if (!hasHydrated) return null
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (user?.role !== 'admin' && user?.role !== 'superuser') {
    return <Navigate to="/dashboard" replace />
  }
  return <Outlet />
}

export function GuestRoute() {
  const { hasHydrated, isAuthenticated } = useAuthStore()
  if (!hasHydrated) return null
  if (isAuthenticated) return <Navigate to="/dashboard" replace />
  return <Outlet />
}
