import type { AlertVariant } from '../../components/ui'
import { AuthError, type AuthErrorCode } from '../../services/auth/types'

export interface AuthNotice {
  variant: AlertVariant
  message: string
}

const notices: Record<AuthErrorCode, AuthNotice> = {
  // Deliberately generic: never reveal which field was wrong.
  INVALID_CREDENTIALS: { variant: 'error', message: 'Email or password is incorrect.' },
  NETWORK: {
    variant: 'error',
    message: 'We couldn’t reach the server. Check your connection and try again.',
  },
  GOOGLE_CANCELLED: {
    variant: 'info',
    message: 'Google sign-in was cancelled. Try again, or sign in with your email.',
  },
  NOT_CONFIGURED: { variant: 'error', message: 'Sign-in isn’t available right now.' },
}

const fallback: AuthNotice = {
  variant: 'error',
  message: 'Something went wrong while signing you in. Please try again.',
}

/** Returns a new object each time so repeated failures re-trigger focus. */
export function toAuthNotice(error: unknown): AuthNotice {
  if (error instanceof AuthError && error.code !== 'NOT_CONFIGURED') return { ...notices[error.code] }
  console.error(error)
  return { ...(error instanceof AuthError ? notices[error.code] : fallback) }
}
