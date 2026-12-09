import { Menu, Wine, X } from 'lucide-react'
import { useEffect, useState } from 'react'

const links = [
  { href: '#concept', label: 'Concept' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#ai-sommelier', label: 'AI Sommelier' },
  { href: '#contact', label: 'Contact' },
] as const

const linkClass =
  'text-sm font-medium text-mist transition-colors duration-300 hover:text-champagne'

export function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }

    function onResize() {
      if (window.matchMedia('(min-width: 1024px)').matches) setOpen(false)
    }

    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <header id="top" className="sticky top-0 z-50 border-b border-gold/20 bg-oxblood/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
        <a href="#top" className="group inline-flex min-w-0 items-center gap-2.5">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-pinot">
            <Wine className="size-4" strokeWidth={1.5} aria-hidden="true" />
          </span>
          <span className="truncate font-display text-lg leading-none tracking-tight text-champagne sm:text-xl">
            TasteWineWith.Me
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className={linkClass}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a href="/login" className="hidden text-sm font-medium text-champagne hover:text-gold lg:inline">
            Sign in
          </a>
          <span className="hidden rounded-full bg-gold px-3 py-1 text-xs font-semibold tracking-wide text-pinot sm:inline-flex">
            Launching Soon
          </span>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-champagne lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            {open ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-gold/20 bg-oxblood px-5 py-3 lg:hidden">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block py-3 text-base font-medium text-champagne"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="/login" className="block py-3 text-base font-medium text-gold">
                Sign in
              </a>
            </li>
          </ul>
          <p className="mt-2 mb-2 inline-flex rounded-full bg-gold px-3 py-1 text-xs font-semibold tracking-wide text-pinot sm:hidden">
            Launching Soon
          </p>
        </nav>
      ) : null}
    </header>
  )
}
