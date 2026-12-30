import { Navigate } from 'react-router-dom'
import { PageTitle } from '../components/PageTitle'
import { Button, Card } from '../components/ui'
import { useAuth } from '../context/AuthContext'

export function DashboardPage() {
  const { user, signOut } = useAuth()
  if (!user) return <Navigate to="/login" replace />

  return (
    <main className="flex min-h-screen items-center justify-center p-5">
      <PageTitle>Dashboard</PageTitle>
      <Card className="w-full max-w-md">
        <h1 className="text-subtitle">Signed in — dashboard coming soon</h1>
        <p className="mb-6 mt-2 break-words text-muted">You’re signed in as {user.email}.</p>
        <Button variant="secondary" onClick={signOut}>
          Sign out
        </Button>
      </Card>
    </main>
  )
}
