import { useCallback, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { IntroSequence } from './intro/IntroSequence'
import { shouldPlayIntro } from './intro/shouldPlayIntro'
import { DashboardPage } from './pages/DashboardPage'
import { ForgotPasswordPage } from './pages/ForgotPasswordPage'
import { LoginPage } from './pages/login/LoginPage'
import { SignupPage } from './pages/SignupPage'
import { StyleguidePage } from './pages/styleguide/StyleguidePage'

export function App() {
  // Decided once per page load, so in-app navigation never replays it.
  const [introPlaying, setIntroPlaying] = useState(shouldPlayIntro)
  const endIntro = useCallback(() => setIntroPlaying(false), [])

  return (
    <>
      {introPlaying && <IntroSequence onDone={endIntro} />}
      <div inert={introPlaying}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/styleguide" element={<StyleguidePage />} />
          {/* Covers "/" and unknown URLs. */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </>
  )
}
