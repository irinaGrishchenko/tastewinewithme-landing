import { ArrowRight, Grape, Smartphone, Sparkles, Trophy, type LucideIcon } from 'lucide-react'
import { Eyebrow } from './Eyebrow'

const features: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: 'AI-Enriched Wine Profiles',
    body: 'Automatic region, varietal, and tasting profile enrichment.',
    icon: Grape,
  },
  {
    title: 'Smart Sentiment Synthesis',
    body: 'AI aggregates dozens of raw guest comments into clear flavor consensus while protecting data integrity.',
    icon: Sparkles,
  },
  {
    title: 'Live Leaderboard & Reveal',
    body: "Dramatic final reveal of the group's favorite bottle once the tasting concludes.",
    icon: Trophy,
  },
  {
    title: 'Mobile-First Table UX',
    body: 'Designed specifically for one-handed use while holding a wine glass.',
    icon: Smartphone,
  },
]

export function Capabilities() {
  return (
    <section id="ai-sommelier" className="theme-dark relative overflow-hidden bg-pinot text-champagne">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 left-1/2 size-[34rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Eyebrow tone="dark">AI Sommelier</Eyebrow>
        <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[1.1] font-medium tracking-tight text-balance text-champagne sm:text-5xl">
          A sommelier who listens to the room.
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
          AI gives every bottle its region, varietal, and profile, then gathers the table’s impressions
          into one lucid summary — precise enough to keep, light enough to stay out of the pour. The
          sommelier can switch the model from the list available for generating that text.
        </p>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {features.map((feature) => (
            <li
              key={feature.title}
              className="rounded-2xl border border-gold/25 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/55 hover:bg-white/10"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-gold/15 text-gold ring-1 ring-gold/40">
                <feature.icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-2xl leading-tight text-champagne">{feature.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">{feature.body}</p>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="group mt-12 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-pinot transition duration-300 hover:-translate-y-0.5 hover:bg-champagne"
        >
          Get Early Access
          <ArrowRight
            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  )
}
