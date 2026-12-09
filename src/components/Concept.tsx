import { QrCode, SlidersHorizontal, Users, type LucideIcon } from 'lucide-react'
import { Eyebrow } from './Eyebrow'

const pillars: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: 'Zero-Friction Guest Entry',
    body: 'Guests scan a QR code at the table and start rating immediately—no sign-ups or passwords.',
    icon: QrCode,
  },
  {
    title: 'Curated Event Lifecycle',
    body: 'Hosts control the exact pouring order and pace of the degustation in real time.',
    icon: SlidersHorizontal,
  },
  {
    title: 'Collective Palate Insights',
    body: 'Aggregate live group ratings and tasting impressions into a memorable post-event summary.',
    icon: Users,
  },
]

export function Concept() {
  return (
    <section id="concept" className="border-t border-gold/20">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <Eyebrow tone="dark">Executive Summary</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-[1.1] font-medium tracking-tight text-balance text-champagne sm:text-5xl">
              A shared palate, without the paperwork.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-mist sm:text-lg">
            Traditional tastings still run on messy paper sheets, whispered scores, and a host juggling the
            order of the pour. TasteWineWith.Me replaces that with a digital, real-time flow: guests join from
            the table, the host conducts the flight, and the evening closes as one story worth keeping.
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
