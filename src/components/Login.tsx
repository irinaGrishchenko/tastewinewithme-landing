import { ArrowRight, Wine } from 'lucide-react'
import { useState, type FormEvent } from 'react'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Mode = 'email' | 'code'

export function Login() {
  const [mode, setMode] = useState<Mode>('email')
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState<'email' | 'code' | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (mode === 'email') {
      if (!emailPattern.test(email.trim())) {
        setError('Enter the email registered for your sommelier account.')
        return
      }
      setEmail(email.trim())
      setError('')
      setDone('email')
      return
    }
    if (code.trim().length < 4) {
      setError('Enter the join code from your host.')
      return
    }
    setError('')
    setDone('code')
  }

  return (
    <div className="theme-dark relative min-h-screen bg-black text-white">
      <a href="/" className="absolute top-6 left-6 z-10 inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
        <Wine className="size-4 text-[#c5a059]" strokeWidth={1.5} aria-hidden="true" />
        TasteWineWith.Me
      </a>
      <div className="grid min-h-screen items-center lg:grid-cols-2">
        <div className="flex justify-center px-6 py-24 lg:px-12">
          <img
            src="/login-panel.jpg"
            alt="Degustation. Taste slowly. Write it down. Guided degustations with sommelier notes, blind flights, and a private record of every glass you score."
            className="w-full max-w-xl"
          />
        </div>

        <div className="mx-auto w-full max-w-md px-6 pb-16 lg:px-10">
          <h1 className="text-4xl font-semibold tracking-tight">Sign in</h1>
          <p className="mt-3 text-sm leading-relaxed text-white/70">
            {mode === 'email'
              ? 'Use the email registered for your sommelier account.'
              : 'Enter the code from the table to join a tasting in progress.'}
          </p>

          {done ? (
            <div role="status" className="mt-8 rounded-2xl border border-white/15 px-5 py-6">
              <p className="text-lg font-medium">
                {done === 'email' ? 'Check your inbox.' : 'Code received.'}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                {done === 'email'
                  ? `A sign-in link is ready for ${email}.`
                  : 'The tasting opens when your host starts the flight.'}
              </p>
              <button
                type="button"
                className="mt-4 text-sm text-white underline underline-offset-4"
                onClick={() => setDone(null)}
              >
                Use a different {done === 'email' ? 'email' : 'code'}
              </button>
            </div>
          ) : (
            <form className="mt-8" noValidate onSubmit={handleSubmit}>
              <label htmlFor={mode === 'email' ? 'email' : 'code'} className="text-xs tracking-[0.18em] text-white/55 uppercase">
                {mode === 'email' ? 'Email' : 'Join code'}
              </label>
              {mode === 'email' ? (
                <input
                  id="email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  spellCheck={false}
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    if (error) setError('')
                  }}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'login-error' : undefined}
                  className="mt-2 min-h-12 w-full rounded-lg border border-white/20 bg-transparent px-4 text-base text-white"
                />
              ) : (
                <input
                  id="code"
                  name="code"
                  type="text"
                  autoComplete="one-time-code"
                  value={code}
                  onChange={(event) => {
                    setCode(event.target.value)
                    if (error) setError('')
                  }}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'login-error' : undefined}
                  className="mt-2 min-h-12 w-full rounded-lg border border-white/20 bg-transparent px-4 text-base tracking-[0.2em] text-white uppercase"
                />
              )}
              {error ? (
                <p id="login-error" role="alert" className="mt-3 text-sm text-[#e7b4b8]">
                  {error}
                </p>
              ) : null}
              <button
                type="submit"
                className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#782B31] text-sm font-medium text-white transition duration-300 hover:bg-[#8d3940]"
              >
                Continue
                <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </form>
          )}

          <p className="mt-6 text-sm text-white/70">
            {mode === 'email' ? (
              <>
                Joining a tasting?{' '}
                <button
                  type="button"
                  className="text-white underline underline-offset-4"
                  onClick={() => {
                    setMode('code')
                    setError('')
                    setDone(null)
                  }}
                >
                  Enter a join code
                </button>
              </>
            ) : (
              <button
                type="button"
                className="text-white underline underline-offset-4"
                onClick={() => {
                  setMode('email')
                  setError('')
                  setDone(null)
                }}
              >
                Sign in with email
              </button>
            )}
          </p>
        </div>
      </div>
    </div>
  )
}
