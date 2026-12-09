import { QrCode, Sparkles, Wine, type LucideIcon } from 'lucide-react'
import { Eyebrow } from './Eyebrow'

const steps: { label: string; body: string; icon: LucideIcon }[] = [
  {
    label: 'Act as the sommelier',
    body: 'Build the tasting flight and set the serving order. Vintage, winery, drinking window, and major critics’ scores are written by AI from trusted sources only. The sommelier can adjust any of that text.',
    icon: Wine,
  },
  {
    label: 'Act as a guest',
    body: 'Join via QR code, explore bottle profiles, and submit blind or open ratings and sensory notes.',
    icon: QrCode,
  },
  {
    label: 'See every rating',
    body: 'In the end, each bottle shows the guests’ scores, gathered into one summary of the night.',
    icon: Sparkles,
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-gold/20">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Eyebrow tone="dark">How It Works</Eyebrow>
        <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.1] font-medium tracking-tight text-balance text-champagne sm:text-5xl">
          Dive headfirst into the tasting. Let the AI do the calculus.
        </h2>

        <ol className="mt-16 space-y-14 md:space-y-20" aria-label="How a tasting works">
          {steps.map((step, index) => {
            const onLeft = index % 2 === 0
            return (
              <li key={step.label} className={`max-w-xl ${onLeft ? 'md:mr-auto' : 'md:ml-auto md:text-right'}`}>
                <div className={`flex items-center gap-3 ${onLeft ? '' : 'md:flex-row-reverse'}`}>
                  <step.icon className="size-5 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="font-display text-4xl leading-tight text-gold sm:text-5xl">{step.label}</h3>
                </div>
                <p className={`mt-4 max-w-md text-base leading-relaxed text-mist ${onLeft ? '' : 'md:ml-auto'}`}>
                  {step.body}
                </p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
