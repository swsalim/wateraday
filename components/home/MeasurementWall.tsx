'use client'

import { useState } from 'react'
import Link from 'next/link'

import { ConversionMetrics } from '@/config/metrics'
import { convertValue, getMetricFromSlug } from '@/lib/metrics'
import { cn } from '@/lib/utils'

const WALL = [
  { slug: 'liter', mark: 'L' },
  { slug: 'milliliter', mark: 'mL' },
  { slug: 'us-fluid-ounce', mark: 'fl oz' },
  { slug: 'us-legal-cup', mark: 'cup' },
  { slug: 'us-liquid-gallon', mark: 'gal' },
  { slug: 'us-liquid-quart', mark: 'qt' },
  { slug: 'us-liquid-pint', mark: 'pt' },
  { slug: 'us-tablespoon', mark: 'tbsp' },
  { slug: 'us-teaspoon', mark: 'tsp' },
] as const

export function MeasurementWall() {
  const [active, setActive] = useState('liter')
  const activeMeta = getMetricFromSlug(active, ConversionMetrics)
  const target = active === 'milliliter' ? 'liter' : 'milliliter'
  const equivalent = convertValue(1, active, target)

  return (
    <section
      className="bg-ice dark:bg-paper-2"
      aria-labelledby="measure-wall-heading"
    >
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-aqua">
          Unit reference
        </p>
        <h2
          id="measure-wall-heading"
          className="font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl"
        >
          Everyday measures
        </h2>

        <ul className="mt-6 grid grid-cols-3 gap-2 md:mt-8 md:grid-cols-9">
          {WALL.map((item) => {
            const selected = active === item.slug
            return (
              <li key={item.slug}>
                <button
                  type="button"
                  onClick={() => setActive(item.slug)}
                  aria-pressed={selected}
                  aria-label={
                    getMetricFromSlug(item.slug, ConversionMetrics)?.name
                  }
                  className={cn(
                    'min-h-12 w-full rounded-2xl border font-heading text-lg font-bold transition-colors',
                    'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus',
                    selected
                      ? 'border-teal-700 bg-teal-700 text-white dark:border-aqua dark:bg-aqua dark:text-deep-ink'
                      : 'border-rule bg-foam text-ink hover:border-teal-700 dark:bg-surface dark:hover:border-aqua'
                  )}
                >
                  {item.mark}
                </button>
              </li>
            )
          })}
        </ul>

        <div
          className="mt-4 flex flex-col gap-3 rounded-2xl border border-rule bg-foam p-5 md:flex-row md:items-center md:justify-between md:p-6 dark:bg-surface"
          aria-live="polite"
        >
          {activeMeta && equivalent ? (
            <>
              <p className="font-heading text-xl font-bold tabular-nums tracking-tight text-ink md:text-2xl">
                1 {activeMeta.name} ={' '}
                <span className="whitespace-nowrap text-teal-700 dark:text-aqua">
                  {equivalent} {target === 'liter' ? 'L' : 'mL'}
                </span>
              </p>
              <Link
                href={`/volume/${active}/${target}`}
                className="w-fit text-sm font-semibold text-teal-700 underline underline-offset-4 dark:text-aqua"
              >
                Convert to {target}s
              </Link>
            </>
          ) : null}
        </div>
      </div>
    </section>
  )
}
