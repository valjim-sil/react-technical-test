import { Navigate, Outlet } from 'react-router-dom'

import { useAuthStore } from '@/store/auth.store'

const PublicGuard = () => {
  const { isAuthenticated, token } = useAuthStore()

  if (isAuthenticated && token) {
    return <Navigate to="/dashboard" />
  }

  return <Outlet />
}

export default PublicGuard
