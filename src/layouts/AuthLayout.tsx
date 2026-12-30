import type { ReactNode } from 'react'
import { Wordmark } from '../components/Wordmark'
import { BrandPanel } from './BrandPanel'
import { CornerArch } from './CornerArch'

/**
 * Shared shell for sign-in, sign-up and password recovery. The intro animation
 * lands on the brand area, so its size comes from tokens.css.
 */
export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col lg:grid lg:grid-cols-[var(--brand-panel-width)_1fr]">
      <header className="flex h-[var(--brand-header-height)] shrink-0 items-center bg-navy px-5 text-paper sm:px-8 lg:hidden">
        <Wordmark />
      </header>
      <BrandPanel />
      <main className="relative flex flex-1 justify-center px-5 py-10 sm:px-8 sm:py-16 lg:items-center lg:py-12">
        <CornerArch />
        <div className="relative w-full max-w-md">{children}</div>
      </main>
    </div>
  )
}
