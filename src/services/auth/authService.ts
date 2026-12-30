import { AuthError, type AuthResult } from './types'

/** The contract the UI depends on. Every method rejects with an AuthError. */
export interface AuthService {
  signInWithEmail(email: string, password: string, remember: boolean): Promise<AuthResult>
  signInWithGoogle(): Promise<AuthResult>
  signOut(): Promise<void>
}

const MOCK_DELAY_MS = 800
const DEMO_EMAIL = 'demo@teamforge.dev'
const DEMO_PASSWORD = 'password123'

const wait = () => new Promise<void>((resolve) => setTimeout(resolve, MOCK_DELAY_MS))

/** Lets you preview failures: /login?mock=network or /login?mock=google-cancelled */
const mockScenario = () => new URLSearchParams(window.location.search).get('mock')

const mockAuthService: AuthService = {
  // TODO(backend): POST /api/auth/login on the Spring Boot backend with
  // { email, password, remember }. Map 401 to INVALID_CREDENTIALS and a failed
  // fetch to NETWORK. `remember` should control the session cookie's lifetime.
  async signInWithEmail(email, password) {
    await wait()
    if (mockScenario() === 'network') throw new AuthError('NETWORK')
    if (email.toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      throw new AuthError('INVALID_CREDENTIALS')
    }
    return { user: { id: 'mock-email-user', email: DEMO_EMAIL, name: 'Demo User' } }
  },

  // TODO(backend): open Google Identity Services with the public client ID, then
  // send the returned ID token to the Spring Boot backend, which must verify it.
  // Never trust the token in the browser. Map a closed popup to GOOGLE_CANCELLED.
  async signInWithGoogle() {
    await wait()
    if (mockScenario() === 'network') throw new AuthError('NETWORK')
    if (mockScenario() === 'google-cancelled') throw new AuthError('GOOGLE_CANCELLED')
    return {
      user: { id: 'mock-google-user', email: 'google.user@example.com', name: 'Google User' },
    }
  },

  // TODO(backend): call the Spring Boot sign-out endpoint so the server
  // invalidates the session and clears its cookie.
  async signOut() {},
}

const notConfigured = async (): Promise<never> => {
  throw new AuthError(
    'NOT_CONFIGURED',
    'The real auth service is not implemented. Set VITE_USE_MOCK_AUTH=true in .env.local.',
  )
}

// TODO(backend): replace these stubs with the real calls described above.
const backendAuthService: AuthService = {
  signInWithEmail: notConfigured,
  signInWithGoogle: notConfigured,
  signOut: notConfigured,
}

export const authService: AuthService =
  import.meta.env.VITE_USE_MOCK_AUTH === 'true' ? mockAuthService : backendAuthService
