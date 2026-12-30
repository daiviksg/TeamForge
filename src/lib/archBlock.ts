interface ArchBlock {
  center: [number, number]
  inner: number
  outer: number
  /** Degrees, counter-clockwise from the right: 0 is right, 90 is the top. */
  from: number
  to: number
}

/** SVG path for one stone of an arch. Shared by the logo and the bridge illustration. */
export function archBlock({ center: [cx, cy], inner, outer, from, to }: ArchBlock): string {
  const point = (radius: number, degrees: number) => {
    const angle = (degrees * Math.PI) / 180
    return `${(cx + radius * Math.cos(angle)).toFixed(2)} ${(cy - radius * Math.sin(angle)).toFixed(2)}`
  }
  return [
    `M${point(outer, to)}`,
    `A${outer} ${outer} 0 0 1 ${point(outer, from)}`,
    `L${point(inner, from)}`,
    `A${inner} ${inner} 0 0 0 ${point(inner, to)}`,
    'Z',
  ].join('')
}
