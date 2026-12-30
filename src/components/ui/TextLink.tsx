import { Link, type LinkProps } from 'react-router-dom'
import { cx } from '../../lib/cx'

export function TextLink({ className, ...props }: LinkProps) {
  return (
    <Link
      className={cx(
        'rounded font-medium text-teal underline underline-offset-4 hover:text-navy',
        className,
      )}
      {...props}
    />
  )
}
