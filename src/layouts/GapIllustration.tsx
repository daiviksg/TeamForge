const filledSkills = [
  { label: 'ML', x: 20, y: 20 },
  { label: 'Backend', x: 144, y: 20 },
  { label: 'Frontend', x: 20, y: 76 },
]

const CHIP = { width: 112, height: 44, radius: 22 }

/** A team with three skills covered, and a candidate approaching the gap. */
export function GapIllustration() {
  return (
    <svg
      viewBox="0 0 384 140"
      className="w-full max-w-sm font-body text-small font-medium"
      aria-hidden="true"
    >
      <rect width="276" height="140" rx="20" className="fill-navy-soft" />

      {filledSkills.map(({ label, x, y }) => (
        <g key={label}>
          <rect x={x} y={y} width={CHIP.width} height={CHIP.height} rx={CHIP.radius} className="fill-paper" />
          <text x={x + CHIP.width / 2} y={y + 27} textAnchor="middle" className="fill-navy">
            {label}
          </text>
        </g>
      ))}

      <rect
        x="144"
        y="76"
        width={CHIP.width}
        height={CHIP.height}
        rx={CHIP.radius}
        fill="none"
        strokeWidth="2"
        strokeDasharray="6 5"
        className="stroke-accent"
      />
      <text x="200" y="103" textAnchor="middle" className="fill-accent">
        UI/UX?
      </text>

      <g className="gap-candidate">
        <path
          d="M318 98H266m7-6-7 6 7 6"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-accent"
        />
        <circle cx="350" cy="98" r="24" className="fill-accent" />
        <circle cx="350" cy="91" r="6" className="fill-navy" />
        <path d="M338 110a12 10 0 0 1 24 0z" className="fill-navy" />
      </g>
    </svg>
  )
}
