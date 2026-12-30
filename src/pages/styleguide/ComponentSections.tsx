import {
  Alert,
  Button,
  Card,
  Checkbox,
  Divider,
  GoogleButton,
  Input,
  PasswordInput,
  TextLink,
} from '../../components/ui'
import { Section, Specimen } from './Section'

// `hover` pins the hover color so it can be shown without a pointer.
const buttonVariants = [
  { variant: 'primary', hover: '!bg-navy-soft' },
  { variant: 'secondary', hover: '!bg-paper-alt' },
  { variant: 'ghost', hover: '!bg-paper-alt' },
] as const

export function ComponentSections() {
  return (
    <>
      <Section title="Button">
        <div className="space-y-6">
          {buttonVariants.map(({ variant, hover }) => (
            <Specimen key={variant} label={`${variant}: default, hover, focus, disabled, loading`}>
              <div className="flex flex-wrap gap-4">
                <Button variant={variant}>Default</Button>
                <Button variant={variant} className={hover}>
                  Hover
                </Button>
                <Button variant={variant} className="focus-ring">
                  Focus
                </Button>
                <Button variant={variant} disabled>
                  Disabled
                </Button>
                <Button variant={variant} loading>
                  Loading
                </Button>
              </div>
            </Specimen>
          ))}
        </div>
      </Section>

      <Section title="GoogleButton" note="Colors are fixed by Google’s branding guidelines.">
        <div className="grid gap-6 sm:grid-cols-2">
          <Specimen label="Default">
            <GoogleButton />
          </Specimen>
          <Specimen label="Focus">
            <GoogleButton className="focus-ring" />
          </Specimen>
          <Specimen label="Disabled">
            <GoogleButton disabled />
          </Specimen>
          <Specimen label="Loading">
            <GoogleButton loading />
          </Specimen>
        </div>
      </Section>

      <Section title="Input and PasswordInput">
        <div className="grid items-start gap-6 sm:grid-cols-2">
          <Input label="Default" placeholder="Placeholder" />
          <Input label="With hint" hint="Shown to teammates on your profile." />
          <Input label="Focus" className="focus-ring" />
          <Input label="With error" defaultValue="demo@" error="Enter a valid email address." />
          <Input label="Disabled" defaultValue="Can’t edit this" disabled />
          <PasswordInput label="Password" defaultValue="password123" autoComplete="off" />
          <PasswordInput
            label="Password with error"
            defaultValue="short"
            autoComplete="off"
            error="Password must be at least 8 characters."
          />
          <PasswordInput label="Password disabled" defaultValue="password123" autoComplete="off" disabled />
        </div>
      </Section>

      <Section title="Checkbox">
        <div className="flex flex-wrap gap-6">
          <Checkbox label="Unchecked" />
          <Checkbox label="Checked" defaultChecked />
          <Checkbox label="Disabled" disabled />
          <Checkbox label="Disabled, checked" disabled defaultChecked />
        </div>
      </Section>

      <Section title="Alert" note="Errors use role=alert and announce immediately; info uses role=status.">
        <div className="grid gap-4 sm:grid-cols-2">
          <Alert variant="error">Email or password is incorrect.</Alert>
          <Alert variant="info">Google sign-in was cancelled.</Alert>
        </div>
      </Section>

      <Section title="Card, Divider and TextLink">
        <Card className="max-w-md space-y-5">
          <p>Cards group related content on paper backgrounds.</p>
          <Divider />
          <p>
            Links look like <TextLink to="/login">go to sign in</TextLink>.
          </p>
          <Divider label="or" />
          <Button variant="secondary" fullWidth>
            Full-width button
          </Button>
        </Card>
      </Section>
    </>
  )
}
