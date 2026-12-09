import { Sparkles } from 'lucide-react'

const flavors = ['Rose', 'Tar', 'Cherry', 'Leather']
const guests = [
  { initial: 'A', className: 'bg-pinot text-champagne' },
  { initial: 'M', className: 'bg-burgundy text-champagne' },
  { initial: 'S', className: 'bg-gold text-pinot' },
]

export function TastingCard() {
  return (
    <article
      aria-label="Live tasting session for 2019 Barolo DOCG, guest rating 4.8 out of 5"
      className="overflow-hidden rounded-[1.75rem] border border-pinot/10 bg-cream shadow-[0_30px_70px_-36px_rgba(74,14,28,0.7)] transition duration-500 hover:-translate-y-1"
    >
      <div className="h-1 bg-gold" aria-hidden="true" />
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-burgundy uppercase">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full rounded-full bg-burgundy/50 motion-safe:animate-ping" />
              <span className="relative size-2 rounded-full bg-burgundy" />
            </span>
            Live
          </p>
          <p className="rounded-full border border-gold/50 px-2.5 py-1 text-[0.68rem] font-medium tracking-[0.14em] text-burgundy uppercase">
            Open tasting
          </p>
        </div>

        <div className="mt-4 flex gap-1.5" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((dot) => (
            <span
              key={dot}
              className={`h-1 rounded-full ${dot === 2 ? 'w-6 bg-pinot' : dot < 2 ? 'w-3 bg-burgundy/35' : 'w-3 bg-pinot/15'}`}
            />
          ))}
        </div>

        <p className="mt-6 text-xs font-medium tracking-[0.2em] text-burgundy uppercase">2019</p>
        <p className="mt-1 font-display text-[2.4rem] leading-none text-pinot">Barolo DOCG</p>
        <p className="mt-2 text-sm text-ink-soft">Piedmont, Italy</p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-blush px-3.5 py-3 ring-1 ring-gold/35 sm:px-4">
            <p className="text-[0.68rem] font-medium tracking-[0.16em] text-ink-soft uppercase">Guest Rating</p>
            <p className="mt-1.5 font-display text-3xl leading-none text-pinot">
              <span className="sr-only">Guest rating </span>
              4.8
              <span className="sr-only"> out of 5</span>
              <span aria-hidden="true" className="text-burgundy">
                {' '}
                ★
              </span>
            </p>
          </div>
          <div className="rounded-2xl border border-pinot/10 px-3.5 py-3 sm:px-4">
            <p className="text-[0.68rem] font-medium tracking-[0.16em] text-ink-soft uppercase">Varietal</p>
            <p className="mt-1.5 font-display text-[1.65rem] leading-none text-pinot">Nebbiolo</p>
          </div>
        </div>

        <blockquote className="mt-5 border-l-2 border-gold bg-blush/80 py-3 pr-3 pl-4">
          <p className="flex items-center gap-1.5 text-[0.68rem] font-medium tracking-[0.16em] text-burgundy uppercase">
            <Sparkles className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
            AI Tasting Note
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink">
            Rose petal, tar, and sun-warmed cherry — a long, structured finish the table keeps returning to.
          </p>
        </blockquote>

        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Flavors in the tasting note">
          {flavors.map((flavor) => (
            <li
              key={flavor}
              className="rounded-full border border-gold/45 bg-cream px-2.5 py-1 text-xs text-burgundy"
            >
              {flavor}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-pinot/10 pt-4">
          <div className="flex -space-x-2" aria-hidden="true">
            {guests.map((guest) => (
              <span
                key={guest.initial}
                className={`flex size-8 items-center justify-center rounded-full border-2 border-cream text-xs font-medium ${guest.className}`}
              >
                {guest.initial}
              </span>
            ))}
          </div>
          <p className="text-xs text-ink-soft">18 guest ratings</p>
        </div>
      </div>
    </article>
  )
}
