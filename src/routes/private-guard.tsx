import { Navigate, Outlet } from 'react-router-dom'

import { useAuthStore } from '@/store/auth.store'

const PrivateGuard = () => {
  const { isAuthenticated, token } = useAuthStore()

  if (!isAuthenticated && !token) {
    return <Navigate to="/auth" replace />
  }

  return <Outlet />
}

export default PrivateGuard
