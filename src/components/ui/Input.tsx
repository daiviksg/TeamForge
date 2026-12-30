import { useId, type ComponentProps, type ReactNode } from 'react'
import { cx } from '../../lib/cx'

export interface InputProps extends ComponentProps<'input'> {
  label: string
  hint?: string
  error?: string
  /** Control rendered inside the field, at its right edge. */
  trailing?: ReactNode
}

export function Input({ label, hint, error, trailing, id, className, ...props }: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const hintId = `${inputId}-hint`
  const errorId = `${inputId}-error`
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(' ')

  return (
    <div>
      <label htmlFor={inputId} className="mb-2 block text-small font-medium">
        {label}
      </label>
      <div className="relative">
        <input
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          className={cx(
            'h-12 w-full rounded-control border bg-surface px-4 text-navy transition-colors placeholder:text-muted',
            'disabled:cursor-not-allowed disabled:opacity-60',
            error ? 'border-error' : 'border-border enabled:hover:border-muted',
            Boolean(trailing) && 'pr-20',
            className,
          )}
          {...props}
        />
        {trailing && (
          <div className="absolute inset-y-0 right-1 flex items-center">{trailing}</div>
        )}
      </div>
      {hint && (
        <p id={hintId} className="mt-2 text-small text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-2 text-small font-medium text-error">
          {error}
        </p>
      )}
    </div>
  )
}
