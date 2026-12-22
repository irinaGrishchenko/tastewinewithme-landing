import { ArrowRight, QrCode } from 'lucide-react'
import { Eyebrow } from './Eyebrow'
import { TastingCard } from './TastingCard'

function WineGlass({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 280" className={className} aria-hidden="true">
      <defs>
        <clipPath id="wine-bowl">
          <ellipse cx="70" cy="86" rx="35" ry="55" />
        </clipPath>
      </defs>
      <ellipse cx="70" cy="86" rx="36" ry="56" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <rect x="34" y="92" width="72" height="52" fill="#6B1D2F" opacity="0.55" clipPath="url(#wine-bowl)" />
      <path d="M70 142v72" stroke="currentColor" strokeWidth="1.25" />
      <path d="M40 222h60" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <path d="M46 222c8 10 40 10 48 0" fill="none" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  )
}

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 right-[-8%] size-[36rem] rounded-full bg-pinot/40 blur-3xl" />
        <div className="absolute bottom-[-8rem] left-[-6rem] size-[24rem] rounded-full bg-gold/15 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pt-12 pb-20 sm:px-8 sm:pt-16 lg:grid-cols-2 lg:gap-16 lg:pt-20 lg:pb-28">
        <div>
          <Eyebrow tone="dark">FOR SOMMELIERS & EVENT HOSTS</Eyebrow>
          <h1 className="mt-5 font-display text-[2.65rem] leading-[1.05] font-medium tracking-tight text-balance text-champagne sm:text-6xl lg:text-[4rem]">
            Prep and Host Automated Wine Tastings
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
            Build your wine lineup fast, let guests rate every pour by QR code, and automate live scoring and summaries — no printed sheets or manual tallying.
          </p>

          <div className="mt-8 flex flex-col items-start gap-4">
            <a
              href="#contact"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-medium tracking-wide text-pinot transition duration-300 hover:-translate-y-0.5 hover:bg-champagne sm:w-auto"
            >
              Get Early Access
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
            <p className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-gold/50 bg-cream/80 px-4 py-2 text-sm leading-none text-ink">
              <QrCode className="size-4 shrink-0 self-center text-burgundy" strokeWidth={1.5} aria-hidden="true" />
              <span className="leading-none">No app download required</span>
              <span className="leading-none text-burgundy" aria-hidden="true">
                •
              </span>
              <span className="leading-none">Instant QR join</span>
            </p>
          </div>
        </div>

        <div className="relative isolate mx-auto w-full max-w-md lg:max-w-none">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 z-0 hidden size-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/35 lg:block"
          />
          <WineGlass className="pointer-events-none absolute top-6 -right-14 z-0 hidden h-80 w-auto text-gold/50 lg:block" />
          <div className="relative z-10">
            <TastingCard />
          </div>
        </div>
      </div>
    </section>
  )
}
