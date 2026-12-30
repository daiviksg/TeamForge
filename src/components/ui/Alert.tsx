import type { ComponentProps } from 'react'
import { cx } from '../../lib/cx'

export type AlertVariant = 'error' | 'info'

interface AlertProps extends ComponentProps<'div'> {
  variant?: AlertVariant
}

const variants: Record<AlertVariant, string> = {
  error: 'border-error text-error',
  info: 'border-teal text-teal',
}

/** Pass a ref and call `.focus()` to move focus here after a failed action. */
export function Alert({ variant = 'info', className, children, ...props }: AlertProps) {
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      tabIndex={-1}
      className={cx(
        'flex items-start gap-3 rounded-control border bg-surface px-4 py-3 text-small font-medium',
        variants[variant],
        className,
      )}
      {...props}
    >
      <svg className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.75" />
        <path
          d={variant === 'error' ? 'M10 6v4.5M10 13.75v.01' : 'M10 9.5V14M10 6.25v.01'}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <div>{children}</div>
    </div>
  )
}
