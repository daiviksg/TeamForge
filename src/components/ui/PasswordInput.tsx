import { useState } from 'react'
import { Input, type InputProps } from './Input'

type PasswordInputProps = Omit<InputProps, 'type' | 'trailing'>

export function PasswordInput(props: PasswordInputProps) {
  const [visible, setVisible] = useState(false)

  return (
    <Input
      {...props}
      type={visible ? 'text' : 'password'}
      autoCapitalize="none"
      spellCheck={false}
      trailing={
        <button
          type="button"
          disabled={props.disabled}
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="h-10 rounded-control px-3 text-small font-medium text-teal enabled:hover:bg-paper-alt disabled:cursor-not-allowed disabled:opacity-60"
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      }
    />
  )
}
