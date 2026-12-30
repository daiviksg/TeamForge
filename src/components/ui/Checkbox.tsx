import type { ComponentProps } from 'react'
import { cx } from '../../lib/cx'

interface CheckboxProps extends Omit<ComponentProps<'input'>, 'type'> {
  label: string
}

/** Native checkbox, tinted with our palette. The whole label is clickable. */
export function Checkbox({ label, className, ...props }: CheckboxProps) {
  return (
    <label
      className={cx(
        'inline-flex min-h-6 cursor-pointer items-center gap-2 text-small',
        'has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60',
        className,
      )}
    >
      <input type="checkbox" className="h-5 w-5 shrink-0 cursor-[inherit] accent-navy" {...props} />
      {label}
    </label>
  )
}
