import Link from 'next/link'
import { ArrowUpRight } from '@phosphor-icons/react/ssr'

const zones = [
  {
    level: 80,
    label: 'Too little',
    cue: 'Loss exceeds intake',
    body: 'Thirst, dark urine and fatigue can signal dehydration. Severe symptoms need medical care.',
    href: '/guides/dehydration',
    link: 'Signs of dehydration',
  },
  {
    level: 47,
    label: 'Balanced',
    cue: 'Intake matches loss',
    body: 'For most healthy adults, manageable thirst and pale yellow urine are useful everyday clues.',
    href: '/urine-color-chart',
    link: 'Check the color chart',
  },
  {
    level: 15,
    label: 'Too much',
    cue: 'Intake exceeds loss',
    body: 'Drinking too much too quickly can dilute blood sodium, especially during endurance events.',
    href: '/guides/drinking-too-much-water',
    link: 'How much is too much',
  },
] as const

function BalanceGlass({ level }: { level: number }) {
  const inset = 16 + level * 0.1
  return (
    <svg
      viewBox="0 0 100 120"
      className="h-24 w-20 shrink-0 md:h-32 md:w-28"
      aria-hidden
    >
      <ellipse cx="50" cy="109" rx="46" ry="7" fill="#12abb2" opacity=".15" />
      <path
        d="M10 12Q50 2 90 12L80 101Q50 115 20 101Z"
        fill="#87dcd8"
        fillOpacity=".25"
        stroke="#61b6c3"
        strokeWidth="1.5"
      />
      <path
        d={`M${inset} ${level}H${100 - inset}L76 98Q50 110 24 98Z`}
        fill="#14b8b5"
        opacity=".8"
      />
      <ellipse
        cx="50"
        cy={level}
        rx={50 - inset}
        ry="6"
        fill="#83efe5"
        stroke="#10a5a6"
      />
      <ellipse
        cx="50"
        cy="12"
        rx="40"
        ry="6"
        fill="none"
        stroke="#65b8c4"
        strokeWidth="1.5"
      />
      <path
        d="M21 20L29 94M30 23L34 70"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        opacity=".7"
      />
    </svg>
  )
}

export function HydrationBalance() {
  return (
    <section
      className="bg-ice dark:bg-paper-2"
      aria-labelledby="balance-heading"
    >
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-aqua">
          Hydration balance
        </p>
        <h2
          id="balance-heading"
          className="font-heading text-3xl font-bold leading-tight tracking-tight text-ink md:text-4xl"
        >
          Too little or too much water
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-2">
          Aim to replace what you lose. These signs offer clues, but urine color
          alone can’t diagnose a fluid imbalance.
        </p>

        <div className="mt-8 grid divide-y divide-rule rounded-3xl bg-surface md:grid-cols-3 md:divide-x md:divide-y-0">
          {zones.map((zone) => (
            <div key={zone.href} className="flex flex-col p-5 lg:p-8">
              <div className="flex items-center gap-4 md:flex-col md:items-start">
                <BalanceGlass level={zone.level} />
                <div>
                  <h3 className="font-heading text-2xl font-bold tracking-tight text-ink">
                    {zone.label}
                  </h3>
                  <p className="text-sm font-semibold text-teal-700 dark:text-aqua">
                    {zone.cue}
                  </p>
                </div>
              </div>
              <p className="mb-5 mt-3 leading-relaxed text-ink-2">
                {zone.body}
              </p>
              <Link
                href={zone.href}
                className="group mt-auto inline-flex items-center gap-1 font-semibold text-ink hover:underline"
              >
                {zone.link}
                <ArrowUpRight className="link-arrow" aria-hidden />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
