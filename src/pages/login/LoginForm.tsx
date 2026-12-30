import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button, Checkbox, Input, PasswordInput, TextLink } from '../../components/ui'
import { loginSchema, type LoginValues } from './loginSchema'

interface LoginFormProps {
  onSubmit: (values: LoginValues) => Promise<void>
  loading: boolean
  disabled: boolean
}

export function LoginForm({ onSubmit, loading, disabled }: LoginFormProps) {
  // Defaults: validate on submit, then re-validate on change.
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', remember: false },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <fieldset disabled={disabled} className="min-w-0">
        <legend className="sr-only">Sign in with email</legend>
        <div className="space-y-5">
          <Input
            label="Email"
            type="email"
            autoComplete="email"
            required
            error={errors.email?.message}
            {...register('email')}
          />
          <PasswordInput
            label="Password"
            autoComplete="current-password"
            required
            error={errors.password?.message}
            {...register('password')}
          />
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
            <Checkbox label="Remember me" {...register('remember')} />
            <TextLink to="/forgot-password" className="text-small">
              Forgot password?
            </TextLink>
          </div>
          <Button type="submit" fullWidth loading={loading} loadingText="Signing in…">
            Sign in
          </Button>
        </div>
      </fieldset>
    </form>
  )
}
