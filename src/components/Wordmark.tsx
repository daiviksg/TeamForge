import { BRAND } from '../config/brand'
import { LogoMark } from './LogoMark'

export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2 font-heading text-subtitle font-bold">
      <LogoMark className="h-9 w-9 shrink-0" />
      {BRAND.name}
    </span>
  )
}
