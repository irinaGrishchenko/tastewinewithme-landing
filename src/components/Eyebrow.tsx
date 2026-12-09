type EyebrowProps = {
  children: string
  tone?: 'light' | 'dark'
  center?: boolean
}

export function Eyebrow({ children, tone = 'light', center = false }: EyebrowProps) {
  const color = tone === 'dark' ? 'text-gold' : 'text-burgundy'

  return (
    <p
      className={`${center ? 'flex justify-center' : 'inline-flex'} items-center gap-3 text-xs font-medium tracking-[0.22em] uppercase ${color}`}
    >
      <span className="h-px w-8 bg-gold" aria-hidden="true" />
      {children}
      {center ? <span className="h-px w-8 bg-gold" aria-hidden="true" /> : null}
    </p>
  )
}
