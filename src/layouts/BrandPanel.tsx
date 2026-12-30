import { Wordmark } from '../components/Wordmark'
import { BRAND } from '../config/brand'
import { BridgeIllustration } from './BridgeIllustration'

/** Desktop only; AuthLayout shows a compact header on smaller screens. */
export function BrandPanel() {
  return (
    <aside className="hidden flex-col justify-between gap-12 bg-navy p-12 text-paper lg:flex xl:p-16">
      <Wordmark />
      <div>
        <p className="text-small font-semibold uppercase tracking-wider text-accent">
          {BRAND.eyebrow}
        </p>
        {/* Not a heading: each page's form owns the h1. */}
        <p className="mt-4 font-heading text-title font-bold xl:text-display">
          {BRAND.headline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <p className="mt-5 max-w-md text-on-dark-muted">{BRAND.supportingLine}</p>
      </div>
      <BridgeIllustration />
    </aside>
  )
}
