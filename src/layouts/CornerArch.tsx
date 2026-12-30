import { archBlock } from '../lib/archBlock'

const RINGS = [
  { inner: 150, outer: 196, className: 'fill-coral' },
  { inner: 100, outer: 146, className: 'fill-accent' },
  { inner: 50, outer: 96, className: 'fill-mint' },
]

/** Decorative arches in the bottom-right corner; hidden where they could touch the form. */
export function CornerArch() {
  return (
    <svg
      viewBox="0 0 200 200"
      className="pointer-events-none absolute bottom-0 right-0 hidden w-40 xl:block 2xl:w-64"
      aria-hidden="true"
    >
      {RINGS.map(({ inner, outer, className }) => (
        <path
          key={className}
          d={archBlock({ center: [200, 200], inner, outer, from: 90, to: 180 })}
          className={className}
        />
      ))}
    </svg>
  )
}
