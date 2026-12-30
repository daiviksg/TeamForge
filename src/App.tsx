import { Navigate, Route, Routes } from 'react-router-dom'
import { DashboardPage } from './pages/DashboardPage'
import { ForgotPasswordPage } from './pages/ForgotPasswordPage'
import { LoginPage } from './pages/login/LoginPage'
import { SignupPage } from './pages/SignupPage'
import { StyleguidePage } from './pages/styleguide/StyleguidePage'

export function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/styleguide" element={<StyleguidePage />} />
      {/* Covers "/" and unknown URLs. */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
