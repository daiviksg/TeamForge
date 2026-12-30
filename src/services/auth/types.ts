export interface AuthUser {
  id: string
  email: string
  name: string
}

export interface AuthResult {
  user: AuthUser
}

export type AuthErrorCode =
  | 'INVALID_CREDENTIALS'
  | 'NETWORK'
  | 'GOOGLE_CANCELLED'
  /** The real backend was selected but isn't implemented yet. */
  | 'NOT_CONFIGURED'

export class AuthError extends Error {
  readonly code: AuthErrorCode

  constructor(code: AuthErrorCode, message: string = code) {
    super(message)
    this.name = 'AuthError'
    this.code = code
  }
}
