import Link from 'next/link'

import { cn } from '@/lib/utils'
import { NATIONAL_ACADEMIES_WATER_URL } from '@/components/home/HomeSourcesFaq'

const adults = [
  {
    label: 'Adult men',
    liters: '3.7',
    ounces: '125',
  },
  {
    label: 'Adult women',
    liters: '2.7',
    ounces: '91',
  },
]

const ageGroups = [
  { name: '1–3 years', liters: '1.3', ounces: '44' },
  { name: '4–8 years', liters: '1.7', ounces: '57' },
  { name: '9–13 years, boys', liters: '2.4', ounces: '81' },
  { name: '9–13 years, girls', liters: '2.1', ounces: '71' },
  { name: '14–18 years, boys', liters: '3.3', ounces: '112' },
  { name: '14–18 years, girls', liters: '2.3', ounces: '78' },
]

/**
 * Adequate intake reference from National Academies guidelines.
 * Includes fluids from water, beverages, and food.
 */
export function TableWaterIntake({ className }: { className?: string }) {
  return (
    <div
      className={cn('grid gap-6 lg:grid-cols-[2fr_3fr] lg:gap-10', className)}
    >
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
        {adults.map((row) => (
          <div
            key={row.label}
            className="flex flex-col justify-center rounded-2xl border border-rule bg-ice p-4 md:p-6 dark:bg-paper-2"
          >
            <p className="text-sm font-semibold text-ink-2">{row.label}</p>
            <p className="mt-1 font-heading text-4xl font-bold tabular-nums tracking-tight text-teal-700 md:text-5xl dark:text-aqua">
              {row.liters} L
            </p>
            <p className="mt-1 text-sm tabular-nums text-ink-2">
              {row.ounces} fl oz
            </p>
          </div>
        ))}
      </div>

      <div>
        <table className="w-full text-right text-sm tabular-nums md:text-base">
          <caption className="sr-only">
            Recommended daily water intake by age group
          </caption>
          <thead>
            <tr className="border-b border-rule text-sm text-ink-2">
              <th scope="col" className="py-3 text-left font-semibold">
                Children &amp; teens
              </th>
              <th scope="col" className="py-3 pl-2 font-semibold">
                Liters
              </th>
              <th scope="col" className="py-3 pl-2 font-semibold">
                US fl oz
              </th>
            </tr>
          </thead>
          <tbody>
            {ageGroups.map((group) => (
              <tr
                key={group.name}
                className="border-rule/70 border-b last:border-b-0"
              >
                <th scope="row" className="py-3 text-left font-medium text-ink">
                  {group.name}
                </th>
                <td className="py-3 pl-2 font-bold text-teal-700 dark:text-aqua">
                  {group.liters}
                </td>
                <td className="py-3 pl-2 text-ink-2">{group.ounces}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/** Homepage section wrapping guidelines + adult measure highlights */
export function DailyGuidelines() {
  return (
    <section
      className="bg-foam dark:bg-surface"
      aria-labelledby="daily-guidelines-heading"
    >
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-aqua">
            Intake guidelines
          </p>
          <h2
            id="daily-guidelines-heading"
            className="font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl"
          >
            Daily water intake by age and sex
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-2">
            These estimates include water from food and all drinks.{' '}
            <Link
              href="/#calculator"
              className="font-semibold text-teal-700 underline underline-offset-4 dark:text-aqua"
            >
              Use the calculator
            </Link>{' '}
            for a personal estimate.
          </p>
        </div>

        <TableWaterIntake className="mt-6 md:mt-8" />

        <p className="mt-6 text-sm leading-relaxed text-ink-2">
          Source:{' '}
          <a
            href={NATIONAL_ACADEMIES_WATER_URL}
            className="font-semibold text-teal-700 underline underline-offset-4 dark:text-aqua"
            target="_blank"
            rel="noopener noreferrer"
          >
            National Academies
          </a>
          . If you need to limit fluids, follow your clinician’s advice.{' '}
          <Link
            href="/guides/water-intake-for-kids"
            className="font-semibold text-teal-700 underline underline-offset-4 dark:text-aqua"
          >
            Water intake guide for kids
          </Link>
        </p>
      </div>
    </section>
  )
}
