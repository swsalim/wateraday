'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'

import { ConversionMetrics } from '@/config/metrics'
import { convertValue, getMetricFromSlug } from '@/lib/metrics'
import { cn } from '@/lib/utils'

const HOME_UNITS = [
  'liter',
  'milliliter',
  'us-legal-cup',
  'us-fluid-ounce',
  'us-liquid-gallon',
  'us-liquid-quart',
  'us-liquid-pint',
  'us-tablespoon',
  'us-teaspoon',
] as const

type UnitSlug = (typeof HOME_UNITS)[number]

/**
 * Bidirectional volume converter for the homepage.
 * Either side edits; the other updates instantly.
 */
export function HomeConverter() {
  const [fromSlug, setFromSlug] = useState<UnitSlug>('liter')
  const [toSlug, setToSlug] = useState<UnitSlug>('us-legal-cup')
  const [litersBase, setLitersBase] = useState(1)
  const [fromDraft, setFromDraft] = useState('1')
  const [toDraft, setToDraft] = useState<string | null>(null)

  const toValue = useMemo(() => {
    return convertValue(litersBase, 'liter', toSlug) ?? ''
  }, [litersBase, toSlug])

  const fromValue = useMemo(() => {
    return convertValue(litersBase, 'liter', fromSlug) ?? ''
  }, [litersBase, fromSlug])

  function handleFromInput(raw: string) {
    setFromDraft(raw)
    setToDraft(null)
    const n = parseFloat(raw)
    if (!Number.isFinite(n)) return
    const asLiters = convertValue(n, fromSlug, 'liter')
    if (asLiters != null) setLitersBase(parseFloat(asLiters))
  }

  function handleToInput(raw: string) {
    setToDraft(raw)
    setFromDraft('')
    const n = parseFloat(raw)
    if (!Number.isFinite(n)) return
    const asLiters = convertValue(n, toSlug, 'liter')
    if (asLiters != null) {
      setLitersBase(parseFloat(asLiters))
      setFromDraft(convertValue(parseFloat(asLiters), 'liter', fromSlug) ?? '')
    }
  }

  function changeFromUnit(slug: UnitSlug) {
    setFromSlug(slug)
    setFromDraft(convertValue(litersBase, 'liter', slug) ?? '')
    setToDraft(null)
  }

  function changeToUnit(slug: UnitSlug) {
    setToSlug(slug)
    setToDraft(null)
  }

  const shownFrom = fromDraft !== '' ? fromDraft : fromValue
  const shownTo = toDraft ?? toValue

  return (
    <section
      className="bg-mist dark:bg-paper"
      aria-labelledby="converter-heading"
      id="converter"
    >
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-aqua">
              Quick converter
            </p>
            <h2
              id="converter-heading"
              className="font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl"
            >
              Convert water volumes
            </h2>
            <p className="mt-3 max-w-[50ch] text-base leading-relaxed text-ink-2">
              Enter a volume in either field to convert it.
            </p>
          </div>
          <Link
            href="/volume-converter"
            className="w-fit text-sm font-semibold text-teal-700 underline underline-offset-4 dark:text-aqua"
          >
            Open full converter
          </Link>
        </div>

        <div className="mt-6 grid items-center gap-2 md:mt-8 md:grid-cols-[1fr_auto_1fr] md:gap-5">
          <UnitField
            id="home-from"
            value={shownFrom}
            unit={fromSlug}
            onValueChange={handleFromInput}
            onUnitChange={changeFromUnit}
          />

          <span
            aria-hidden
            className="text-center font-heading text-3xl font-bold leading-none text-teal-700 dark:text-aqua"
          >
            =
          </span>

          <UnitField
            id="home-to"
            value={shownTo}
            unit={toSlug}
            onValueChange={handleToInput}
            onUnitChange={changeToUnit}
          />
        </div>
      </div>
    </section>
  )
}

function UnitField({
  id,
  value,
  unit,
  onValueChange,
  onUnitChange,
}: {
  id: string
  value: string
  unit: UnitSlug
  onValueChange: (v: string) => void
  onUnitChange: (u: UnitSlug) => void
}) {
  return (
    <div className="min-w-0 rounded-2xl border border-rule bg-foam p-4 md:p-5 dark:bg-surface">
      <label htmlFor={id} className="sr-only">
        Volume in {getMetricFromSlug(unit, ConversionMetrics)?.name}
      </label>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        className={cn(
          'w-full min-w-0 rounded-lg bg-transparent px-2 py-1 font-heading text-3xl font-bold tabular-nums tracking-tight text-ink outline-none md:text-4xl',
          'focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2'
        )}
      />
      <label htmlFor={`${id}-unit`} className="sr-only">
        {id === 'home-from' ? 'First' : 'Second'} volume unit
      </label>
      <select
        id={`${id}-unit`}
        value={unit}
        onChange={(e) => onUnitChange(e.target.value as UnitSlug)}
        className="mt-3 h-11 w-full rounded-xl border border-rule bg-ice px-3 text-base text-ink outline-none focus-visible:ring-2 focus-visible:ring-focus dark:bg-paper-2"
      >
        {HOME_UNITS.map((slug) => (
          <option key={slug} value={slug}>
            {getMetricFromSlug(slug, ConversionMetrics)?.name ?? slug}
          </option>
        ))}
      </select>
    </div>
  )
}
