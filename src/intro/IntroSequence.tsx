import { useEffect, useState, type CSSProperties } from 'react'
import { LogoMark } from '../components/LogoMark'
import { BRAND } from '../config/brand'
import { cx } from '../lib/cx'
import { INTRO_CARDS, type IntroCard } from './introCards'
import './intro.css'

const CARD_COLORS = ['bg-sky', 'bg-accent', 'bg-coral', 'bg-mint', 'bg-surface']

type Phase = 'scatter' | 'gather' | 'reveal'

/** How long each phase lasts before the next one. intro.css fits inside these. */
const PHASES: Record<Phase, { ms: number; next: Phase | null }> = {
  scatter: { ms: 1800, next: 'gather' },
  gather: { ms: 1600, next: 'reveal' },
  reveal: { ms: 1150, next: null },
}

/**
 * Opening animation: scattered opportunities gather into one brand box, which
 * grows into AuthLayout's brand panel. `onDone` must be a stable function.
 */
export function IntroSequence({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>('scatter')

  useEffect(() => {
    const { ms, next } = PHASES[phase]
    const timer = setTimeout(() => (next ? setPhase(next) : onDone()), ms)
    return () => clearTimeout(timer)
  }, [phase, onDone])

  useEffect(() => {
    const skipOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onDone()
    }
    window.addEventListener('keydown', skipOnEscape)
    return () => window.removeEventListener('keydown', skipOnEscape)
  }, [onDone])

  return (
    <div className="intro bg-paper" data-phase={phase} onClick={onDone}>
      <div aria-hidden="true">
        {INTRO_CARDS.map((card, index) => (
          <Card key={card.name} card={card} index={index} />
        ))}
        <div className="intro-box bg-navy text-paper">
          <div className="intro-box-label">
            <LogoMark className="mx-auto mb-2 h-20 w-20" />
            <p className="font-heading text-display font-bold">{BRAND.name}</p>
            <p className="mt-3 text-small font-semibold uppercase tracking-wider text-accent">
              One opportunity model
            </p>
          </div>
        </div>
      </div>
      <button
        type="button"
        className="intro-skip rounded-control border border-navy bg-surface px-4 py-2 text-small font-medium"
      >
        Skip intro
      </button>
    </div>
  )
}

function Card({ card, index }: { card: IntroCard; index: number }) {
  const style = {
    '--wide-x': `${card.wide[0]}vw`,
    '--wide-y': `${card.wide[1]}vh`,
    '--narrow-x': `${card.narrow[0]}vw`,
    '--narrow-y': `${card.narrow[1]}vh`,
    '--tilt': `${card.tilt}deg`,
    '--delay': `${index * 25}ms`,
    '--jitter': `${500 + (index % 4) * 120}ms`,
  } as CSSProperties

  return (
    <div className="intro-card" style={style}>
      <div className={cx('intro-card-face rounded-card p-3 sm:p-5', CARD_COLORS[index % CARD_COLORS.length])}>
        <p className="font-heading text-small font-bold sm:text-subtitle">{card.name}</p>
        <p className="mt-2 inline-block rounded-md border border-dashed border-navy px-2 text-small sm:mt-4">
          {card.rule}
        </p>
      </div>
    </div>
  )
}
