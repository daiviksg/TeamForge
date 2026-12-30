import { archBlock } from '../lib/archBlock'

const ARCH = { center: [24, 29] as [number, number], inner: 10.5, outer: 21 }

/**
 * A bridge whose keystone is the missing teammate. The sides take the current
 * text color. public/favicon.svg is a static copy of this shape.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" strokeLinejoin="round" strokeWidth="2">
      <g className="fill-current stroke-current">
        <path d={archBlock({ ...ARCH, from: 122, to: 180 })} />
        <path d="M3 29h10.5v13H3z" />
        <path d={archBlock({ ...ARCH, from: 0, to: 58 })} />
        <path d="M34.5 29H45v13H34.5z" />
      </g>
      <path
        d={archBlock({ ...ARCH, outer: 25, from: 72, to: 108 })}
        className="logo-keystone fill-accent stroke-accent"
      />
    </svg>
  )
}
