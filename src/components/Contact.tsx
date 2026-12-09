import { Check, Mail } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { CONTACT_EMAIL } from '../config'
import { Eyebrow } from './Eyebrow'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Contact() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'error' | 'done'>('idle')
  const confirmationRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (status === 'done') confirmationRef.current?.focus()
  }, [status])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const address = email.trim()
    if (!emailPattern.test(address)) {
      setStatus('error')
      return
    }
    const subject = encodeURIComponent('Early access')
    const body = encodeURIComponent(`Please keep me posted at ${address}.`)
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
    setEmail(address)
    setStatus('done')
  }

  return (
    <section id="contact" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="theme-light mx-auto max-w-2xl overflow-hidden rounded-[2rem] border border-gold/30 bg-cream text-ink shadow-[0_30px_70px_-40px_rgba(0,0,0,0.45)]">
        <div className="h-1 bg-gold" aria-hidden="true" />
        <div className="px-6 py-10 sm:px-12 sm:py-14">
          <div className="text-center">
            <Eyebrow center>Early Access</Eyebrow>
            <h2 className="mt-4 font-display text-3xl leading-tight font-medium tracking-tight text-balance text-pinot sm:text-4xl">
              Interested in hosting an interactive degustation or collaborating?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-ink-soft">
              Leave your email for launch notes, or write to us directly. Hosts and collaborators hear first.
            </p>
          </div>

          {status === 'done' ? (
            <div
              ref={confirmationRef}
              tabIndex={-1}
              role="status"
              className="mt-8 rounded-2xl border border-gold/40 bg-blush px-5 py-8 text-center"
            >
              <span className="mx-auto flex size-11 items-center justify-center rounded-full bg-pinot text-champagne">
                <Check className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <p className="mt-4 font-display text-3xl text-pinot">Thank you! We'll keep you posted.</p>
              <button
                type="button"
                className="mt-4 text-sm font-medium text-burgundy underline decoration-gold underline-offset-4"
                onClick={() => setStatus('idle')}
              >
                Use a different email
              </button>
            </div>
          ) : (
            <form className="mt-8" noValidate onSubmit={handleSubmit}>
              <label htmlFor="email" className="text-sm font-medium text-ink">
                Email address
              </label>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <input
                  id="email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  spellCheck={false}
                  required
                  value={email}
                  placeholder="you@example.com"
                  aria-invalid={status === 'error'}
                  aria-describedby={status === 'error' ? 'email-error' : undefined}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    if (status === 'error') setStatus('idle')
                  }}
                  className={`min-h-12 w-full flex-1 rounded-full border bg-champagne px-5 text-base text-ink placeholder:text-ink-faint ${
                    status === 'error' ? 'border-burgundy' : 'border-pinot/15'
                  }`}
                />
                <button
                  type="submit"
                  className="min-h-12 shrink-0 rounded-full bg-pinot px-6 text-sm font-medium tracking-wide text-champagne transition duration-300 hover:-translate-y-0.5 hover:bg-burgundy"
                >
                  Get Early Access
                </button>
              </div>
              {status === 'error' ? (
                <p id="email-error" role="alert" className="mt-3 text-sm text-burgundy">
                  Enter a valid email so we can keep you posted.
                </p>
              ) : null}
            </form>
          )}

          <div className="mt-8 flex items-center gap-4" aria-hidden="true">
            <span className="h-px flex-1 bg-pinot/10" />
            <span className="text-xs tracking-[0.18em] text-ink-faint uppercase">or</span>
            <span className="h-px flex-1 bg-pinot/10" />
          </div>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-pinot/15 px-6 text-sm font-medium text-pinot transition duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-blush"
          >
            <Mail className="size-4" strokeWidth={1.5} aria-hidden="true" />
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    </section>
  )
}
