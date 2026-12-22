import { QrCode, Sparkles, Wine, type LucideIcon } from 'lucide-react'
import { Eyebrow } from './Eyebrow'

const steps: { label: string; body: string; icon: LucideIcon }[] = [
  {
    label: 'Set up the tasting',
    body: 'Just add the winery, vintage, and serving order. We will fill in the drinking window, tasting notes, and critic scores from trusted sources — fully editable anytime.',
    icon: Wine,
  },
  {
    label: 'Guests join by QR',
    body: 'No apps or sign-ups. Guests scan the code at the table, browse bottle profiles, and submit blind or open scores and tasting notes.',
    icon: QrCode,
  },
  {
    label: "See the group's favorite",
    body: 'When the last glass is poured, every bottle reveals its live ratings, gathered into one clean summary of the night.',
    icon: Sparkles,
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-gold/20">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Eyebrow tone="dark">HOW IT WORKS</Eyebrow>
        <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.1] font-medium tracking-tight text-balance text-champagne sm:text-5xl">
          Focus on the event. Let us handle the rest.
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
