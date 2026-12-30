import type { CSSProperties } from 'react'
import { archBlock } from '../lib/archBlock'

const CENTER: [number, number] = [240, 236]
const INNER = 118
const OUTER = 204
const LABEL_RADIUS = 161

/** Each stone spans 34 degrees around its angle, leaving a thin joint. */
const STONES = [
  { label: 'ML', angle: 162, className: 'fill-sky stroke-sky' },
  { label: 'Backend', angle: 126, className: 'fill-coral stroke-coral' },
  { label: 'Frontend', angle: 54, className: 'fill-mint stroke-mint' },
  { label: 'Cloud', angle: 18, className: 'fill-paper stroke-paper' },
]

function stonePath(angle: number, outer = OUTER) {
  return archBlock({ center: CENTER, inner: INNER, outer, from: angle - 16, to: angle + 16 })
}

/** The team as a bridge: four skills in place, and the keystone that completes it. */
export function BridgeIllustration() {
  return (
    <svg
      viewBox="0 0 480 246"
      className="w-full max-w-lg overflow-visible font-body text-small font-semibold"
      aria-hidden="true"
      strokeLinejoin="round"
      strokeWidth="6"
    >
      <path d="M8 243H472" strokeLinecap="round" className="stroke-navy-soft" />
      <path
        d={stonePath(90)}
        fill="none"
        strokeWidth="2"
        strokeDasharray="6 5"
        className="stroke-accent"
      />
      {STONES.map(({ label, angle, className }, index) => (
        <g key={label} className="bridge-stone" style={{ '--order': index } as CSSProperties}>
          <path d={stonePath(angle)} className={className} />
          <StoneLabel angle={angle}>{label}</StoneLabel>
        </g>
      ))}
      <g className="bridge-keystone">
        <path d={stonePath(90, OUTER + 16)} className="fill-accent stroke-accent" />
        <StoneLabel angle={90}>UI/UX</StoneLabel>
      </g>
    </svg>
  )
}

function StoneLabel({ angle, children }: { angle: number; children: string }) {
  const [cx, cy] = CENTER
  return (
    <text
      transform={`rotate(${90 - angle} ${cx} ${cy})`}
      x={cx}
      y={cy - LABEL_RADIUS + 5}
      textAnchor="middle"
      strokeWidth="0"
      className="fill-navy"
    >
      {children}
    </text>
  )
}
