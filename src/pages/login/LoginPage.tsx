import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageTitle } from '../../components/PageTitle'
import { Alert, Divider, GoogleButton, TextLink } from '../../components/ui'
import { BRAND } from '../../config/brand'
import { useAuth } from '../../context/AuthContext'
import { AuthLayout } from '../../layouts/AuthLayout'
import { toAuthNotice, type AuthNotice } from './authNotice'
import { LoginForm } from './LoginForm'

type SignInMethod = 'email' | 'google'

export function LoginPage() {
  const { signInWithEmail, signInWithGoogle } = useAuth()
  const navigate = useNavigate()
  const [pending, setPending] = useState<SignInMethod | null>(null)
  const [notice, setNotice] = useState<AuthNotice | null>(null)
  const alertRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (notice) alertRef.current?.focus()
  }, [notice])

  async function attempt(method: SignInMethod, signIn: () => Promise<void>) {
    setNotice(null)
    setPending(method)
    try {
      await signIn()
      navigate('/dashboard')
    } catch (error) {
      setNotice(toAuthNotice(error))
    } finally {
      setPending(null)
    }
  }

  return (
    <AuthLayout>
      <PageTitle>Sign in</PageTitle>
      <h1 className="text-title">Welcome back</h1>
      <p className="mt-2 text-muted">Sign in to continue to {BRAND.name}.</p>

      <div className="mt-8 space-y-6">
        <GoogleButton
          onClick={() => attempt('google', signInWithGoogle)}
          loading={pending === 'google'}
          disabled={pending !== null}
        />
        <Divider label="or" />
        {notice && (
          <Alert ref={alertRef} variant={notice.variant}>
            {notice.message}
          </Alert>
        )}
        <LoginForm
          onSubmit={({ email, password, remember }) =>
            attempt('email', () => signInWithEmail(email, password, remember))
          }
          loading={pending === 'email'}
          disabled={pending !== null}
        />
      </div>

      <p className="mt-8 text-center">
        New to {BRAND.name}? <TextLink to="/signup">Create an account</TextLink>
      </p>
      {/* TODO: link to the real Terms and Privacy pages. */}
      <p className="mt-4 text-center text-small text-muted">
        By continuing, you agree to our <TextLink to="#">Terms</TextLink> and{' '}
        <TextLink to="#">Privacy Policy</TextLink>.
      </p>
    </AuthLayout>
  )
}
