'use client'

import { useState } from 'react'
import Link from 'next/link'

import { presetStyle, WaterIllustration, WaterPanel } from './WaterToolLayout'

const OZ_PER_LITER = 33.8140227
const ML_PER_OZ = 29.5735296

const PRESETS = [
  { label: '16.9 oz', sub: '500 mL bottle', oz: 16.907 },
  { label: '24 oz', sub: 'Sport bottle', oz: 24 },
  { label: '32 oz', sub: '1 US quart', oz: 32 },
  { label: '40 oz', sub: 'Tumbler', oz: 40 },
  { label: '64 oz', sub: 'Half gallon', oz: 64 },
  { label: '128 oz', sub: '1 US gallon', oz: 128 },
]

function rounded(value: number, decimals = 2) {
  return Number(value.toFixed(decimals))
}

export function OzToLitersConverter() {
  const [input, setInput] = useState({ unit: 'oz', value: '64' })
  const amount = Number(input.value)
  const oz = input.unit === 'oz' ? amount : amount * OZ_PER_LITER
  const liters = oz / OZ_PER_LITER
  const ml = oz * ML_PER_OZ
  const cups = oz / 8
  const valid = input.value !== '' && amount >= 0 && Number.isFinite(ml)

  return (
    <section aria-label="Ounces to liters drinking-water converter">
      <WaterPanel
        result={
          valid ? (
            <>
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#087773] dark:text-[#74ede1]">
                8-oz cups
              </h2>
              <p className="mt-1 font-heading text-6xl font-bold tracking-tight text-ink [overflow-wrap:anywhere] sm:text-7xl">
                {rounded(cups)}{' '}
                <span className="text-3xl">{cups === 1 ? 'cup' : 'cups'}</span>
              </p>
              <WaterIllustration count={cups} />
              <dl className="grid grid-cols-2 divide-x divide-rule border-t border-rule pt-4 text-sm text-ink-2 [overflow-wrap:anywhere]">
                <div className="px-2">
                  <dt>Milliliters</dt>
                  <dd className="font-heading text-2xl font-bold text-ink">
                    {Math.round(ml).toLocaleString('en-US')} mL
                  </dd>
                </div>
                <div className="px-2">
                  <dt>US gallons</dt>
                  <dd className="font-heading text-2xl font-bold text-ink">
                    {rounded(oz / 128)}
                  </dd>
                </div>
              </dl>
            </>
          ) : (
            <p>Enter a volume of zero or more to see equivalents.</p>
          )
        }
        note={
          <>
            Formula: 1 US fluid ounce = 0.0295735 liters (29.57 mL); 1 liter =
            33.814 US fluid ounces. Planning daily refills? Use the{' '}
            <Link href="/water-bottle-calculator">water bottle calculator</Link>
            .
          </>
        }
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#087773] dark:text-[#74ede1]">
            Instant two-way converter
          </p>
          <h2 className="mt-1 font-heading text-2xl font-bold tracking-tight">
            Convert US fluid ounces and liters
          </h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            {
              unit: 'oz',
              label: 'US Fluid Ounces',
              suffix: 'fl oz',
              value: rounded(oz),
            },
            {
              unit: 'liters',
              label: 'Liters',
              suffix: 'L',
              value: rounded(liters, 3),
            },
          ].map((field) => (
            <label
              key={field.unit}
              className="min-w-0 text-sm font-semibold text-ink-2"
            >
              {field.label}
              <span className="mt-2 flex items-baseline gap-1 rounded-xl border border-rule bg-paper px-3 py-3 focus-within:outline-2 focus-within:outline-focus">
                <input
                  id={`${field.unit}-input`}
                  type="number"
                  min={0}
                  step="any"
                  inputMode="decimal"
                  value={
                    field.unit === input.unit
                      ? input.value
                      : valid
                        ? field.value
                        : ''
                  }
                  aria-invalid={field.unit === input.unit && !valid}
                  onChange={(e) =>
                    setInput({ unit: field.unit, value: e.target.value })
                  }
                  className="w-full min-w-0 appearance-none bg-transparent font-heading text-2xl font-bold tabular-nums text-ink outline-none sm:text-4xl [&::-webkit-inner-spin-button]:appearance-none"
                />
                <span className="shrink-0">{field.suffix}</span>
              </span>
            </label>
          ))}
        </div>
        <fieldset>
          <legend className="mb-2 font-semibold">
            Quick water bottle presets
          </legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                className={presetStyle}
                aria-pressed={valid && Math.abs(oz - p.oz) < 0.15}
                onClick={() => setInput({ unit: 'oz', value: String(p.oz) })}
              >
                {p.label}
                <span className="block text-xs font-normal">{p.sub}</span>
              </button>
            ))}
          </div>
        </fieldset>
      </WaterPanel>
    </section>
  )
}
