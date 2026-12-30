import type { ComponentProps } from 'react'
import { cx } from '../../lib/cx'
import { Spinner } from './Spinner'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

export interface ButtonProps extends ComponentProps<'button'> {
  variant?: ButtonVariant
  /** Shows a spinner and blocks interaction. */
  loading?: boolean
  /** Replaces the label while loading, e.g. "Signing in…". */
  loadingText?: string
  fullWidth?: boolean
}

const variants: Record<ButtonVariant, string> = {
  primary: 'border-navy bg-navy text-paper enabled:hover:bg-navy-soft',
  secondary: 'border-navy bg-surface text-navy enabled:hover:bg-paper-alt',
  ghost: 'border-transparent bg-transparent text-navy enabled:hover:bg-paper-alt',
}

export function Button({
  variant = 'primary',
  loading = false,
  loadingText,
  fullWidth = false,
  disabled = false,
  type = 'button',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cx(
        'inline-flex h-12 items-center justify-center gap-3 rounded-control border px-5 font-semibold transition-colors',
        'disabled:cursor-not-allowed',
        !loading && 'disabled:opacity-50',
        variants[variant],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {loading && <Spinner />}
      {loading && loadingText ? loadingText : children}
    </button>
  )
}
