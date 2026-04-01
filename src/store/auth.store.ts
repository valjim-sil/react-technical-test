import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import type { AuthUser } from '@/types/auth.type'

type AuthState = {
  user: AuthUser | null
  isAuthenticated: boolean
  token: string | null
}

type AuthActions = {
  setAuth: (user: AuthUser | null, token: string) => void
  clearAuth: () => void
}

type AuthStore = AuthState & AuthActions

const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      token: null,

      setAuth: (user, token) => {
        set({ user, isAuthenticated: true, token })
      },
      clearAuth: () => {
        set({ user: null, isAuthenticated: false, token: null })
      },
    }),
    {
      name: 'auth-storage',
    },
  ),
)

export { useAuthStore }
export type { AuthActions, AuthState, AuthStore }
