import { QrCode, SlidersHorizontal, Users, type LucideIcon } from 'lucide-react'
import { Eyebrow } from './Eyebrow'

const pillars: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: 'Instant QR Join',
    body: 'Guests scan a table QR code and rate right away — no apps, accounts, or printed sheets',
    icon: QrCode,
  },
  {
    title: 'Host Pacing Control',
    body: 'Build your lineup fast, switch the active pour live, and reveal blind results on cue.',
    icon: SlidersHorizontal,
  },
  {
    title: 'Automated Recap',
    body: 'Group ratings and tasting notes come together into a clear summary after the last pour.',
    icon: Users,
  },
]

export function Concept() {
  return (
    <section id="concept" className="border-t border-gold/20">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <Eyebrow tone="dark">WHY USE US</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-[1.1] font-medium tracking-tight text-balance text-champagne sm:text-5xl">
              Prep faster. Host smoothly. Skip the paper.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-mist sm:text-lg">
            Stop wasting hours researching wines before every tasting. Let us do the job instead — we know what to look for in red, white, natural, and sparkling wines, using only trusted sources. Get your full lineup ready in minutes.
          </p>
        </div>

        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {pillars.map((pillar) => (
            <li
              key={pillar.title}
              className="group rounded-2xl border border-pinot/10 bg-cream p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_20px_44px_-30px_rgba(74,14,28,0.55)]"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-gold/20 text-pinot ring-1 ring-gold/45 transition duration-300 group-hover:bg-gold/30">
                <pillar.icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-2xl leading-tight text-pinot">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{pillar.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
