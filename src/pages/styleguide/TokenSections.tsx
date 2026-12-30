import { LogoMark } from '../../components/LogoMark'
import { Section, Specimen } from './Section'

const colors = [
  { name: 'navy', hex: '#14213D', use: 'Primary, text', swatch: 'bg-navy' },
  { name: 'navy-soft', hex: '#1E2E52', use: 'Cards on dark', swatch: 'bg-navy-soft' },
  { name: 'paper', hex: '#F6F4EE', use: 'Main background', swatch: 'bg-paper' },
  { name: 'paper-alt', hex: '#EAE6DC', use: 'Secondary background', swatch: 'bg-paper-alt' },
  { name: 'surface', hex: '#FBFAF6', use: 'Cards, inputs', swatch: 'bg-surface' },
  { name: 'border', hex: '#D8D2C4', use: 'Borders', swatch: 'bg-border' },
  { name: 'muted', hex: '#4A5568', use: 'Secondary text', swatch: 'bg-muted' },
  { name: 'on-dark-muted', hex: '#BFCAD9', use: 'Secondary text on navy', swatch: 'bg-on-dark-muted' },
  { name: 'accent', hex: '#E0A526', use: 'Highlights, focus. Text on navy only', swatch: 'bg-accent' },
  { name: 'teal', hex: '#19665F', use: 'Links, success', swatch: 'bg-teal' },
  { name: 'error', hex: '#B42318', use: 'Errors', swatch: 'bg-error' },
  { name: 'coral', hex: '#F58A6C', use: 'Illustration. Text on it is navy', swatch: 'bg-coral' },
  { name: 'sky', hex: '#7DB8EE', use: 'Illustration. Text on it is navy', swatch: 'bg-sky' },
  { name: 'mint', hex: '#6FCBB0', use: 'Illustration. Text on it is navy', swatch: 'bg-mint' },
]

const typeScale = [
  { label: 'text-display · 48px', className: 'font-heading text-title font-bold sm:text-display', sample: 'Find your gap' },
  { label: 'text-title · 32px', className: 'font-heading text-title font-bold', sample: 'Welcome back' },
  { label: 'text-subtitle · 20px', className: 'font-heading text-subtitle font-bold', sample: 'Section heading' },
  { label: 'text-body · 16px', className: 'text-body', sample: 'You make the final call.' },
  { label: 'text-small · 14px', className: 'text-small', sample: 'Labels, hints and secondary details.' },
]

const spacing = [
  { name: '1', px: 4, width: 'w-1' },
  { name: '2', px: 8, width: 'w-2' },
  { name: '4', px: 16, width: 'w-4' },
  { name: '6', px: 24, width: 'w-6' },
  { name: '8', px: 32, width: 'w-8' },
  { name: '12', px: 48, width: 'w-12' },
  { name: '16', px: 64, width: 'w-16' },
]

export function TokenSections() {
  return (
    <>
      <Section title="Logo" note="A bridge completed by its keystone: the missing teammate.">
        <div className="flex gap-4">
          <div className="rounded-card border border-border bg-surface p-6">
            <LogoMark className="h-20 w-20" />
          </div>
          <div className="rounded-card bg-navy p-6 text-paper">
            <LogoMark className="h-20 w-20" />
          </div>
        </div>
      </Section>

      <Section title="Color">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {colors.map(({ name, hex, use, swatch }) => (
            <li key={name}>
              <div className={`h-16 rounded-control border border-border ${swatch}`} />
              <p className="mt-2 text-small font-semibold">{name}</p>
              <p className="text-small text-muted">{hex}</p>
              <p className="text-small text-muted">{use}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Typography" note="Space Grotesk for headings, Inter for everything else.">
        <div className="space-y-6">
          {typeScale.map(({ label, className, sample }) => (
            <Specimen key={label} label={label}>
              <p className={className}>{sample}</p>
            </Specimen>
          ))}
        </div>
      </Section>

      <Section title="Spacing" note="Tailwind’s 4px base scale.">
        <ul className="space-y-2">
          {spacing.map(({ name, px, width }) => (
            <li key={name} className="flex items-center gap-4 text-small">
              <span className="w-20 text-muted">
                {name} · {px}px
              </span>
              <span className={`h-4 bg-teal ${width}`} />
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Shape and focus">
        <div className="grid gap-6 sm:grid-cols-3">
          <Specimen label="rounded-control · 12px">
            <div className="h-20 rounded-control border border-border bg-surface" />
          </Specimen>
          <Specimen label="rounded-card · 20px">
            <div className="h-20 rounded-card border border-border bg-surface" />
          </Specimen>
          <Specimen label="Focus ring · 3px amber, 2px offset">
            <div className="focus-ring h-20 rounded-control border border-border bg-surface" />
          </Specimen>
        </div>
      </Section>
    </>
  )
}
