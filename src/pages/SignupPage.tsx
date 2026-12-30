import { PageTitle } from '../components/PageTitle'
import { TextLink } from '../components/ui'
import { AuthLayout } from '../layouts/AuthLayout'

export function SignupPage() {
  return (
    <AuthLayout>
      <PageTitle>Create an account</PageTitle>
      <h1 className="text-title">Create an account</h1>
      <p className="mt-2 text-muted">Sign-up is coming soon.</p>
      <p className="mt-8">
        Already have an account? <TextLink to="/login">Sign in</TextLink>
      </p>
    </AuthLayout>
  )
}
