import { PageTitle } from '../../components/PageTitle'
import { Wordmark } from '../../components/Wordmark'
import { ComponentSections } from './ComponentSections'
import { TokenSections } from './TokenSections'

export function StyleguidePage() {
  return (
    <>
      <PageTitle>Styleguide</PageTitle>
      <header className="bg-navy px-5 py-4 text-paper sm:px-8">
        <Wordmark />
      </header>
      <main className="mx-auto max-w-5xl space-y-16 px-5 py-12 sm:px-8">
        <div>
          <h1 className="text-title">Styleguide</h1>
          <p className="mt-2 max-w-xl text-muted">
            Every token and component in the app. Import components from src/components/ui, and
            change values in src/styles/tokens.css.
          </p>
        </div>
        <TokenSections />
        <ComponentSections />
      </main>
    </>
  )
}
