import { ArrowRight, Grape, Smartphone, Sparkles, Trophy, type LucideIcon } from 'lucide-react'
import { Eyebrow } from './Eyebrow'

const features: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: 'Auto-Filled Wine Profiles',
    body: 'Enter the winery and vintage — region, grape variety, and tasting notes fill in automatically.',
    icon: Grape,
  },
  {
    title: 'Clear Group Summary',
    body: 'Dozens of scattered guest comments turn into one readable takeaway of what the room loved most.',
    icon: Sparkles,
  },
  {
    title: 'Live Leaderboard & Reveal',
    body: "Keep blind scores hidden until the end, then reveal the group's favorite bottle together.",
    icon: Trophy,
  },
  {
    title: 'One-Handed Mobile Design',
    body: 'Clean, simple buttons made to tap easily while holding a wine glass.',
    icon: Smartphone,
  },
]

export function Capabilities() {
  return (
    <section id="ai-sommelier" className="theme-dark relative overflow-hidden bg-pinot text-champagne">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 left-1/2 size-[34rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Eyebrow tone="dark">BUILT FOR LIVE TASTINGS</Eyebrow>
        <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[1.1] font-medium tracking-tight text-balance text-champagne sm:text-5xl">
          Everything you need at the table.
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
          Every bottle gets its region, grape variety, and tasting profile automatically. After the last pour, dozens of guest notes turn into one clear recap — ready to share with the room.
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
