import Link from 'next/link'
import {
  ArrowsLeftRight,
  ArrowUpRight,
  Baby,
  Barbell,
  BookOpen,
  Calculator,
  Coffee,
  Drop,
  DropHalf,
  Eyedropper,
  Fire,
  Heart,
  Lightning,
  PintGlass,
  Scales,
  Timer,
  Warning,
} from '@phosphor-icons/react/ssr'

import { cn } from '@/lib/utils'

import { WaterGlasses } from './guide/WaterGlasses'

const guides: {
  href: string
  title: string
  body: string
  icon: typeof BookOpen
}[] = [
  {
    href: '/guides/water-intake-guidelines',
    title: 'Health guidelines',
    body: 'What the National Academies and Mayo Clinic say about daily water, in litres, cups and ounces.',
    icon: BookOpen,
  },
  {
    href: '/water-intake-by-weight',
    title: 'Ounces, cups and weight',
    body: 'How many ounces, cups and liters a day, then the half-your-weight rule and its limits.',
    icon: Scales,
  },
  {
    href: '/guides/drinking-too-much-water',
    title: 'Too much water',
    body: 'How much water is too much in a day, the signs of drinking past thirst, and when to get help.',
    icon: Warning,
  },
  {
    href: '/guides/water-intake-with-creatine',
    title: 'Creatine and water',
    body: 'How much water to mix with a creatine dose, how much to drink across the day, and what research says about dehydration.',
    icon: Barbell,
  },
  {
    href: '/guides/water-intake-for-kids',
    title: 'Water for children',
    body: 'Adequate intakes by age for children and teens. The adult calculator does not apply here.',
    icon: Baby,
  },
  {
    href: '/guides/water-intake-pregnancy',
    title: 'Pregnancy and breastfeeding',
    body: 'How total water needs change in pregnancy and while breastfeeding, and when to ask a clinician.',
    icon: Heart,
  },
  {
    href: '/guides/dehydration',
    title: 'Dehydration signs',
    body: 'Thirst, urine colour, fatigue, how to rehydrate, and when to get medical help.',
    icon: DropHalf,
  },
  {
    href: '/water-bottle-calculator',
    title: 'Bottle refill calculator',
    body: 'Turn your daily water target into exact bottle refills, hourly pacing, and gallon-to-bottle counts.',
    icon: Drop,
  },
  {
    href: '/oz-to-liters',
    title: 'Oz to liters converter',
    body: 'Fast drinking-water converter with one-tap presets for 16.9, 24, 32, 40, 64 and 128 oz bottles.',
    icon: ArrowsLeftRight,
  },
  {
    href: '/urine-color-chart',
    title: 'Urine color hydration checker',
    body: 'Interactive 8-shade Armstrong urine color scale with clear medical context and warning signs.',
    icon: Eyedropper,
  },
  {
    href: '/sweat-rate-calculator',
    title: 'Sweat rate calculator',
    body: 'ACSM-based exercise sweat rate and fluid replacement calculator for runners and athletes.',
    icon: Timer,
  },
  {
    href: '/guides/does-coffee-tea-count-as-water',
    title: 'Does coffee or tea count?',
    body: 'What NASEM and controlled trials say about coffee, tea, caffeine and daily hydration.',
    icon: Coffee,
  },
  {
    href: '/guides/how-many-glasses-of-water-a-day',
    title: 'How many glasses a day?',
    body: 'Why the 8×8 rule is only a shortcut, and how 8-ounce glasses map to NASEM guidelines.',
    icon: PintGlass,
  },
  {
    href: '/guides/gallon-of-water-a-day',
    title: 'Is a gallon a day safe?',
    body: 'Who might need close to 128 oz a day, renal excretion limits, and when a gallon is too much.',
    icon: Warning,
  },
  {
    href: '/guides/electrolyte-water-every-day',
    title: 'Electrolyte water every day',
    body: 'Daily sodium context from WHO and AHA, when electrolytes help, and who should be careful.',
    icon: Lightning,
  },
  {
    href: '/guides/water-intake-for-weight-loss',
    title: 'Water intake for weight loss',
    body: 'What randomized trials actually show about pre-meal water, satiety and beverage swaps.',
    icon: Fire,
  },

  {
    href: '/#calculator',
    title: 'Daily water intake calculator',
    body: 'Estimate your daily intake in litres, glasses and bottles.',
    icon: Calculator,
  },
  {
    href: '/volume-converter',
    title: 'Volume converter',
    body: 'Convert between cups, ounces, milliliters and other measures.',
    icon: ArrowsLeftRight,
  },
]

const groups = [
  {
    id: 'tools',
    label: 'Calculators & tools',
    paths: [
      '/#calculator',
      '/water-bottle-calculator',
      '/water-intake-by-weight',
      '/sweat-rate-calculator',
      '/urine-color-chart',
      '/oz-to-liters',
      '/volume-converter',
    ],
  },
  {
    id: 'daily',
    label: 'Everyday hydration',
    paths: [
      '/guides/how-many-glasses-of-water-a-day',
      '/guides/water-intake-guidelines',
      '/guides/does-coffee-tea-count-as-water',
      '/guides/electrolyte-water-every-day',
      '/guides/gallon-of-water-a-day',
    ],
  },
  {
    id: 'health',
    label: 'Health & safety',
    paths: [
      '/guides/dehydration',
      '/guides/drinking-too-much-water',
      '/guides/water-intake-for-kids',
      '/guides/water-intake-pregnancy',
    ],
  },
  {
    id: 'fitness',
    label: 'Fitness & nutrition',
    paths: [
      '/guides/water-intake-with-creatine',
      '/guides/water-intake-for-weight-loss',
      '/sweat-rate-calculator',
    ],
  },
]

function entry(href: string) {
  const item = guides.find((g) => g.href === href)
  if (!item) throw new Error(`Missing directory entry: ${href}`)
  return item
}

export function DirectoryGroups({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={
        compact
          ? 'grid gap-6 sm:grid-cols-2 xl:grid-cols-4'
          : 'grid gap-10 md:grid-cols-2'
      }
    >
      {groups.map(({ id, label, paths }) => (
        <div key={id} id={compact ? undefined : id} className="scroll-mt-24">
          <h3
            className={
              compact
                ? 'font-heading text-aqua mb-3 text-lg font-bold'
                : 'font-heading mb-3 text-2xl font-bold tracking-tight'
            }
          >
            {label}
          </h3>
          {paths.map(entry).map(({ href, title, icon: Icon, body }) => (
            <Link
              href={href}
              key={href}
              className={`group flex items-center gap-3 ${compact ? 'text-ice hover:text-aqua py-2 text-sm' : 'border-rule hover:text-ocean dark:hover:text-aqua border-t py-4'}`}
            >
              <Icon
                aria-hidden
                weight="duotone"
                className={
                  compact
                    ? 'text-aqua size-5 shrink-0'
                    : 'dark:text-aqua size-7 shrink-0 text-teal-700'
                }
              />
              <span>
                {title}
                {!compact && (
                  <span className="text-ink-2 mt-1 block text-sm leading-relaxed">
                    {body}
                  </span>
                )}
              </span>
              {!compact && (
                <ArrowUpRight
                  aria-hidden
                  className="link-arrow ml-auto size-5 shrink-0"
                />
              )}
            </Link>
          ))}
        </div>
      ))}
    </div>
  )
}

export function RelatedLinks({ hrefs }: { hrefs: string[] }) {
  const onlyGuides = hrefs.every((href) => href.startsWith('/guides/'))
  return (
    <section
      className={cn(
        'text-ink mx-auto w-full max-w-6xl px-0 pb-0 pt-0',
        onlyGuides ? 'px-4 pb-12' : ''
      )}
    >
      <h2 className="font-heading mb-6 text-2xl font-bold tracking-tight">
        {onlyGuides ? 'Related guides' : 'Related guides & tools'}
      </h2>
      <div className="grid gap-4 md:grid-cols-3">
        {hrefs.map(entry).map(({ href, icon: Icon, title, body }) => (
          <Link
            key={href}
            href={href}
            className="bg-ice dark:bg-paper-2 dark:hover:bg-paper-3 group rounded-2xl p-5 hover:bg-teal-100"
          >
            <span className="dark:text-aqua mb-5 flex items-center justify-between text-teal-700">
              <Icon aria-hidden size={32} weight="duotone" />
              <ArrowUpRight aria-hidden size={20} className="link-arrow" />
            </span>
            <h3 className="font-heading text-lg font-bold">{title}</h3>
            <p className="text-ink-2 mt-2 text-sm font-medium leading-relaxed">
              {body}
            </p>
          </Link>
        ))}
      </div>
    </section>
  )
}

export function Library() {
  return (
    <section
      id="guides"
      className="border-rule bg-surface text-ink scroll-mt-16 border-t"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 py-12 md:grid-cols-2 md:px-8 md:py-16">
        <div>
          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight md:text-4xl">
            Water intake guides
          </h2>
          <Link
            href="/guides/how-many-glasses-of-water-a-day"
            className="bg-ice dark:bg-paper-2 group mt-5 flex flex-col-reverse gap-2 rounded-3xl p-6"
          >
            <div>
              <span className="dark:text-aqua text-xs font-bold uppercase tracking-widest text-teal-700">
                Featured guide
              </span>
              <h3 className="font-heading mt-2 max-w-xl text-2xl font-bold leading-tight tracking-tight md:text-3xl">
                How many glasses of water a day should you drink?
              </h3>
              <span className="mt-5 inline-flex items-center gap-2 font-semibold">
                Read the guide{' '}
                <ArrowUpRight aria-hidden className="link-arrow" />
              </span>
            </div>
            <div className="mx-auto w-full max-w-64">
              <WaterGlasses />
            </div>
          </Link>
          <Link
            href="/guides"
            className="dark:text-aqua group mt-5 inline-flex items-center gap-2 font-semibold text-teal-700 hover:underline"
          >
            Browse all guides{' '}
            <ArrowUpRight className="link-arrow" aria-hidden />
          </Link>
        </div>
        <nav
          id="tools"
          aria-labelledby="tools-heading"
          className="scroll-mt-24"
        >
          <h2
            id="tools-heading"
            className="font-heading mb-5 text-3xl font-bold leading-tight tracking-tight md:text-4xl"
          >
            Calculators &amp; tools
          </h2>
          {groups[0].paths.map(entry).map(({ href, title, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="border-rule font-heading dark:hover:text-aqua group flex items-center gap-4 border-t py-4 text-lg font-semibold hover:text-teal-700"
            >
              <Icon
                size={26}
                weight="duotone"
                aria-hidden
                className="dark:text-aqua shrink-0 text-teal-700"
              />
              {title}
              <ArrowUpRight
                className="link-arrow ml-auto shrink-0"
                aria-hidden
              />
            </Link>
          ))}
        </nav>
      </div>
    </section>
  )
}
