'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowsDownUp, ArrowUpRight } from '@phosphor-icons/react/ssr'

import { ConversionMetrics } from '@/config/metrics'
import { convertValue, getMetricFromSlug } from '@/lib/metrics'

import { presetStyle, WaterIllustration, WaterPanel } from './WaterToolLayout'

const field =
  'mt-2 block min-h-12 w-full rounded-xl border border-rule bg-paper px-3 text-base text-ink focus-visible:outline-2 focus-visible:outline-focus'

function UnitField({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (slug: string) => void
}) {
  return (
    <label className="block min-w-0 flex-1 text-sm font-bold">
      {label}
      <select
        className={field}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {ConversionMetrics.map((metric) => (
          <option key={metric.slug} value={metric.slug}>
            {metric.name}
          </option>
        ))}
      </select>
    </label>
  )
}

export function VolumeWorkbench({
  from = 'liter',
  to = 'us-fluid-ounce',
  fixed = false,
}: {
  from?: string
  to?: string
  fixed?: boolean
}) {
  const [amount, setAmount] = useState('1')
  const [source, setSource] = useState(from)
  const [target, setTarget] = useState(to)
  const original = getMetricFromSlug(source)!
  const converted = getMetricFromSlug(target)!
  const value = Number(amount)
  const result = convertValue(value, source, target)
  const cups = Number(convertValue(value, source, 'us-legal-cup'))
  const valid =
    amount !== '' &&
    value >= 0 &&
    Number.isFinite(Number(result)) &&
    Number.isFinite(cups)
  const presets =
    source === 'milliliter'
      ? [250, 500, 750, 1000]
      : source.endsWith('fluid-ounce')
        ? [8, 16, 32, 64]
        : [0.5, 1, 2, 5]
  return (
    <WaterPanel
      note={
        <>
          1 {original.name} ≈ {convertValue(1, source, target)}{' '}
          {converted.plural}.{' '}
          {fixed ? (
            <Link href="/volume-converter">Choose other units</Link>
          ) : (
            source !== target && (
              <Link href={`/volume/${source}/${target}`}>
                See formula and table{' '}
                <ArrowUpRight aria-hidden className="inline" />
              </Link>
            )
          )}
        </>
      }
      result={
        valid ? (
          <div className="break-words">
            <p className="text-sm font-semibold text-ink-2">
              {value} {value === 1 ? original.name : original.plural} equals
              approximately
            </p>
            <p className="mt-2 font-heading text-5xl font-bold tracking-tight text-ink sm:text-6xl">
              {result}
            </p>
            <p className="text-xl font-semibold text-teal-700 dark:text-aqua">
              {result === '1' ? converted.name : converted.plural}
            </p>
            {cups <= 160 && <WaterIllustration count={cups} />}
            <p className="mt-3 text-sm text-ink-2">
              ≈ {cups} US legal {cups === 1 ? 'cup' : 'cups'} (240 mL each)
            </p>
          </div>
        ) : (
          <p>Enter a valid amount to see your conversion.</p>
        )
      }
    >
      <label className="block text-sm font-bold">
        Amount in {original.plural}
        <input
          type="number"
          inputMode="decimal"
          min="0"
          step="any"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          aria-invalid={!valid}
          aria-describedby={!valid ? 'volume-error' : undefined}
          className={`${field} aria-invalid:border-red-500 py-3 font-heading text-3xl tabular-nums`}
        />
      </label>
      {!valid && (
        <p id="volume-error" className="text-sm text-red-700 dark:text-red-300">
          Enter zero or a positive number within range.
        </p>
      )}
      <div className="grid grid-cols-4 gap-2">
        {presets.map((n) => (
          <button
            type="button"
            key={n}
            className={presetStyle}
            aria-pressed={valid && value === n}
            onClick={() => setAmount(String(n))}
          >
            {n}
          </button>
        ))}
      </div>
      {fixed ? (
        <Link
          className="flex items-center justify-center gap-2 rounded-xl bg-teal-700 p-3 font-bold text-white hover:bg-teal-800"
          href={`/volume/${target}/${source}`}
        >
          <ArrowsDownUp aria-hidden size={20} />
          Reverse conversion
        </Link>
      ) : (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end lg:flex-col lg:items-stretch xl:flex-row xl:items-end">
          <UnitField label="From" value={source} onChange={setSource} />
          <button
            type="button"
            aria-label="Swap units"
            onClick={() => {
              setSource(target)
              setTarget(source)
            }}
            className="grid size-12 place-items-center self-center rounded-full bg-ice text-teal-700 hover:bg-teal-100 sm:self-end lg:self-center xl:self-end"
          >
            <ArrowsDownUp
              size={22}
              aria-hidden
              className="sm:rotate-90 lg:rotate-0 xl:rotate-90"
            />
          </button>
          <UnitField label="To" value={target} onChange={setTarget} />
        </div>
      )}
    </WaterPanel>
  )
}
