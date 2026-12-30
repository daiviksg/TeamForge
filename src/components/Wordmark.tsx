import { BRAND } from '../config/brand'

export function Wordmark() {
  return <span className="font-heading text-subtitle font-bold">{BRAND.name}</span>
}
