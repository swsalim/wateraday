import Link from 'next/link'
import { ArrowRight, Scales } from '@phosphor-icons/react/ssr'

import { Mark } from '@/components/Mark'

const zones = [
  {
    key: 'low',
    label: 'Too little',
    cue: 'Dark urine, thirst, fatigue',
    body: 'Mild dehydration can blunt focus and mood. Severe loss needs medical care.',
  },
  {
    key: 'balanced',
    label: 'Balanced',
    cue: 'Pale yellow, steady energy',
    body: 'Enough to match what you lose. Not as much as you can hold.',
  },
  {
    key: 'high',
    label: 'Too much',
    cue: 'Clear urine, bloating, rare risk',
    body: 'Overdrinking can dilute sodium (hyponatremia). Listen to thirst, especially during long endurance efforts with heavy sweat loss.',
    href: '/drinking-too-much-water',
    link: 'How much is too much',
  },
] as const

/**
 * Hydration is a range, not a target to maximise.
 * Educational, not diagnostic.
 */
export function HydrationBalance() {
  return (
    <section className="bg-paper-3" aria-labelledby="balance-heading">
      <div className="mx-auto max-w-[1400px] px-4 py-16 md:px-8 md:py-24">
        <Mark icon={Scales} size={36} className="mb-4" />
        <h2
          id="balance-heading"
          className="max-w-3xl font-heading text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.08] tracking-tight text-ink"
        >
          Too little or too much water
        </h2>
        <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-ink-2 md:text-lg">
          Hydration is not about drinking as much as possible. It is about
          matching intake to loss.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8 md:mt-16 md:gap-12">
          {zones.map((zone) => (
            <div key={zone.key} className="min-w-0">
              <h3
                className={`font-heading text-2xl font-bold tracking-tight ${
                  zone.key === 'balanced' ? 'text-ocean' : 'text-ink'
                }`}
              >
                {zone.label}
              </h3>
              <p className="mt-2 text-base text-ink">{zone.cue}</p>
              <p className="mt-3 max-w-[36ch] text-base leading-relaxed text-ink-2">
                {zone.body}
              </p>
              {zone.key === 'low' ? (
                <Link
                  href="/dehydration"
                  className="mt-4 inline-flex items-center gap-1.5 font-semibold text-ocean underline-offset-4 hover:underline"
                >
                  Dehydration signs
                  <ArrowRight weight="bold" size={16} aria-hidden />
                </Link>
              ) : null}
              {zone.key === 'high' ? (
                <Link
                  href={zone.href}
                  className="mt-4 inline-flex items-center gap-1.5 font-semibold text-ocean underline-offset-4 hover:underline"
                >
                  {zone.link}
                  <ArrowRight weight="bold" size={16} aria-hidden />
                </Link>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
