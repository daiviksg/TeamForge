import type { ReactNode } from 'react'

interface SectionProps {
  title: string
  note?: string
  children: ReactNode
}

export function Section({ title, note, children }: SectionProps) {
  return (
    <section>
      <h2 className="text-subtitle">{title}</h2>
      {note && <p className="mt-1 text-small text-muted">{note}</p>}
      <div className="mt-5">{children}</div>
    </section>
  )
}

export function Specimen({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-2 text-small text-muted">{label}</p>
      {children}
    </div>
  )
}
