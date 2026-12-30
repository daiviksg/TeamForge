import { useMemo, useState, type ReactNode } from 'react'
import { authService } from '../services/auth/authService'
import type { AuthUser } from '../services/auth/types'
import { AuthContext, type AuthContextValue } from './AuthContext'

// TODO(backend): the user lives in memory only, so a refresh signs you out.
// Don't store tokens in localStorage. The backend will likely set an httpOnly
// cookie; restore the session here on mount by asking it for the current user.
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      async signInWithEmail(email, password, remember) {
        const result = await authService.signInWithEmail(email, password, remember)
        setUser(result.user)
      },
      async signInWithGoogle() {
        const result = await authService.signInWithGoogle()
        setUser(result.user)
      },
      async signOut() {
        await authService.signOut()
        setUser(null)
      },
    }),
    [user],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
