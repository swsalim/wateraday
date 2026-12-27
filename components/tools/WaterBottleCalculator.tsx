'use client'

import { useState } from 'react'
import Link from 'next/link'

import { presetStyle, WaterIllustration, WaterPanel } from './WaterToolLayout'

const TARGET_PRESETS_OZ = [
  { label: '64 oz', oz: 64, sub: '8 cups' },
  { label: '80 oz', oz: 80, sub: '2.4 L' },
  { label: '100 oz', oz: 100, sub: '3.0 L' },
  { label: '128 oz', oz: 128, sub: '1 US gal' },
]

const BOTTLE_PRESETS = [
  { label: '16.9 oz', sub: '500 mL standard', oz: 16.907 },
  { label: '20 oz', sub: '591 mL', oz: 20 },
  { label: '24 oz', sub: '710 mL', oz: 24 },
  { label: '32 oz', sub: '946 mL / 1 qt', oz: 32 },
  { label: '40 oz', sub: '1.18 L tumbler', oz: 40 },
  { label: '64 oz', sub: 'Half gallon', oz: 64 },
  { label: '750 mL', sub: '25.4 oz', oz: 25.3605 },
  { label: '1 Liter', sub: '33.8 oz', oz: 33.814 },
]

export function WaterBottleCalculator() {
  const [unit, setUnit] = useState('oz')
  const [targetOz, setTargetOz] = useState(96)
  const [bottle, setBottle] = useState('24')
  const [wakingHours, setWakingHours] = useState(16)
  const bottleOz = Number(bottle)
  const valid = bottleOz >= 4 && bottleOz <= 128
  const bottles = targetOz / Math.max(4, bottleOz)
  const liters = targetOz * 0.0295735
  const targetDisplay =
    unit === 'oz' ? `${targetOz} oz` : `${liters.toFixed(1)} L`

  return (
    <section aria-label="Water bottle refill calculator">
      <WaterPanel
        result={
          valid ? (
            <>
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#087773] dark:text-[#74ede1]">
                Bottles / day
              </h2>
              <p className="mt-1 font-heading text-6xl font-bold tracking-tight text-ink sm:text-7xl">
                {bottles.toFixed(1)}
              </p>
              <p className="mt-1 text-ink-2">
                {bottles < 1
                  ? `Drink ${targetDisplay} over ${wakingHours} hours`
                  : `1 bottle every ~${(wakingHours / bottles).toFixed(1)} hrs`}
              </p>
              <WaterIllustration count={bottles} bottle />
              <dl className="grid grid-cols-3 divide-x divide-rule border-t border-rule pt-4 text-sm text-ink-2">
                <div>
                  <dt>Hourly pace</dt>
                  <dd className="font-heading text-xl font-bold text-ink sm:text-2xl">
                    {(targetOz / wakingHours).toFixed(1)}{' '}
                    <span className="text-sm">oz/hr</span>
                  </dd>
                  <dd className="text-xs">
                    ≈ {Math.round((liters * 1000) / wakingHours)} mL/hr
                  </dd>
                </div>
                <div>
                  <dt>Total liters</dt>
                  <dd className="font-heading text-xl font-bold text-ink sm:text-2xl">
                    {liters.toFixed(2)} L
                  </dd>
                  <dd className="text-xs">{targetOz} US fl oz</dd>
                </div>
                <div>
                  <dt>8-oz cups</dt>
                  <dd className="font-heading text-xl font-bold text-ink sm:text-2xl">
                    {(targetOz / 8).toFixed(1)}
                  </dd>
                  <dd className="text-xs">US customary cups</dd>
                </div>
              </dl>
            </>
          ) : (
            <p>Enter a bottle size between 4 and 128 fl oz.</p>
          )
        }
        note={
          <>
            Bottles per day = daily target ÷ bottle size. Hourly pace = daily
            target ÷ waking hours. Steady sipping beats chugging large volumes
            at once. Healthy adult kidneys excrete roughly 0.8–1.0 L (27–34 fl
            oz) per hour at maximum rate. Need your personalized target first?
            Try the{' '}
            <Link href="/#calculator">daily water intake calculator</Link>.
          </>
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-2xl font-bold tracking-tight">
            Bottle refill planner
          </h2>
          <div
            role="group"
            aria-label="Daily target unit"
            className="flex rounded-xl bg-paper p-1"
          >
            {['oz', 'L'].map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnit(u)}
                aria-pressed={unit === u}
                className="cursor-pointer rounded-lg px-3 py-2 text-sm font-semibold text-ink-2 hover:text-ink aria-pressed:bg-[#087773] aria-pressed:text-white"
              >
                {u === 'oz' ? 'US fl oz' : 'Liters (L)'}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h3 className="sr-only">Set your daily goal and bottle size</h3>
          <label
            className="flex items-baseline justify-between gap-2 font-semibold"
            htmlFor="daily-target"
          >
            Daily water target
            <span className="font-heading text-3xl font-bold tabular-nums">
              {targetDisplay}
            </span>
          </label>
          <input
            type="range"
            min={32}
            max={160}
            step={2}
            value={targetOz}
            aria-valuetext={targetDisplay}
            id="daily-target"
            onChange={(e) => setTargetOz(e.target.valueAsNumber)}
            className="h-8 w-full cursor-pointer accent-[#087773] dark:accent-[#74ede1]"
          />
          <div className="grid grid-cols-4 gap-2">
            {TARGET_PRESETS_OZ.map((p) => (
              <button
                key={p.label}
                type="button"
                className={presetStyle}
                aria-pressed={targetOz === p.oz}
                onClick={() => setTargetOz(p.oz)}
              >
                {p.label}
                <span className="block text-xs font-normal">{p.sub}</span>
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <label htmlFor="custom-bottle-oz" className="font-semibold">
              Bottle size <span className="sr-only">in fluid ounces</span>
            </label>
            <div className="flex items-baseline gap-2 text-sm text-ink-2">
              <input
                id="custom-bottle-oz"
                type="number"
                inputMode="decimal"
                min={4}
                max={128}
                step="any"
                value={bottle}
                onChange={(e) => setBottle(e.target.value)}
                aria-invalid={!valid}
                aria-describedby={!valid ? 'bottle-error' : undefined}
                className="w-28 rounded-xl border border-rule bg-paper px-2 py-1 text-right font-heading text-xl font-bold tabular-nums text-ink focus:outline-2 focus:outline-focus"
              />
              fl oz {valid && `(${Math.round(bottleOz * 29.5735)} mL)`}
            </div>
          </div>
          {!valid && (
            <p
              id="bottle-error"
              className="mb-2 text-sm text-rose-700 dark:text-rose-300"
            >
              Use 4–128 fl oz.
            </p>
          )}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {BOTTLE_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                className={presetStyle}
                aria-pressed={Math.abs(bottleOz - p.oz) < 0.2}
                onClick={() => setBottle(String(p.oz))}
              >
                {p.label}
                <span className="block text-xs font-normal">{p.sub}</span>
              </button>
            ))}
          </div>
        </div>
        <div>
          <label
            className="flex items-baseline justify-between gap-2 font-semibold"
            htmlFor="waking-hours"
          >
            Waking hours
            <span className="font-heading text-2xl font-bold tabular-nums">
              {wakingHours} <span className="text-sm">hrs/day</span>
            </span>
          </label>
          <input
            type="range"
            min={10}
            max={20}
            step={1}
            value={wakingHours}
            id="waking-hours"
            onChange={(e) => setWakingHours(e.target.valueAsNumber)}
            className="block h-8 w-full cursor-pointer accent-[#087773] dark:accent-[#74ede1]"
          />
        </div>
      </WaterPanel>
    </section>
  )
}
