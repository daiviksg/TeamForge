import type { ReactNode } from 'react'
import { Wordmark } from '../components/Wordmark'
import { BrandPanel } from './BrandPanel'

/** Shared shell for sign-in, sign-up and password recovery. */
export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col lg:grid lg:grid-cols-[45%_55%]">
      <header className="bg-navy px-6 py-4 text-paper lg:hidden">
        <Wordmark />
      </header>
      <BrandPanel />
      <main className="flex flex-1 justify-center px-5 py-10 sm:px-8 sm:py-16 lg:items-center lg:py-12">
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  )
}
