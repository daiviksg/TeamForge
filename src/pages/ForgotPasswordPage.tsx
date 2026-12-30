import { PageTitle } from '../components/PageTitle'
import { TextLink } from '../components/ui'
import { AuthLayout } from '../layouts/AuthLayout'

export function ForgotPasswordPage() {
  return (
    <AuthLayout>
      <PageTitle>Reset your password</PageTitle>
      <h1 className="text-title">Reset your password</h1>
      <p className="mt-2 text-muted">Password reset is coming soon.</p>
      <p className="mt-8">
        <TextLink to="/login">Back to sign in</TextLink>
      </p>
    </AuthLayout>
  )
}
