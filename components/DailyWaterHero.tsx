'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'

import { cn } from '@/lib/utils'
import {
  calculateWaterIntakeMl,
  formatVolume,
  mlToBottles,
  mlToCups,
  mlToGlasses,
  mlToLiters,
} from '@/lib/water-intake'
import { Slider } from '@/components/ui/Slider'
import { LivingWaterMeasure } from '@/components/craft/LivingWaterMeasure'
import { WaveDivider } from '@/components/craft/WaveDivider'

type Sex = 'male' | 'female'
type Activity = 'rare' | 'occasional' | 'weekly' | 'daily'
type UnitSystem = 'metric' | 'us'

const ACTIVITY_OPTIONS: { value: Activity; label: string }[] = [
  { value: 'rare', label: 'Low' },
  { value: 'occasional', label: 'Moderate' },
  { value: 'weekly', label: 'High' },
  { value: 'daily', label: 'Very high' },
]

function kgToLb(kg: number) {
  return Math.round(kg * 2.20462)
}
function lbToKg(lb: number) {
  return Math.round(lb / 2.20462)
}
function cmToIn(cm: number) {
  return Math.round(cm / 2.54)
}
function inToCm(inches: number) {
  return Math.round(inches * 2.54)
}

export function DailyWaterHero() {
  const reduce = useReducedMotion()
  const [sex, setSex] = useState<Sex>('male')
  const [age, setAge] = useState(28)
  const [weightKg, setWeightKg] = useState(70)
  const [heightCm, setHeightCm] = useState(170)
  const [activity, setActivity] = useState<Activity>('occasional')
  const [units, setUnits] = useState<UnitSystem>('metric')
  const [ml, setMl] = useState(() =>
    calculateWaterIntakeMl({
      gender: 'male',
      age: 28,
      weight: 70,
      height: 170,
      activity: 'occasional',
    })
  )

  useEffect(() => {
    const next = calculateWaterIntakeMl({
      gender: sex,
      age,
      weight: weightKg,
      height: heightCm,
      activity,
    })
    setMl(next)
  }, [sex, age, weightKg, heightCm, activity])

  const liters = mlToLiters(ml)
  const contextualLinks = useMemo(() => {
    const links: { href: string; label: string; hint: string }[] = []

    if (liters >= 3.3) {
      links.push({
        href: '/guides/gallon-of-water-a-day',
        label: 'Is a gallon a day safe?',
        hint: 'Check upper limits and pacing',
      })
    }
    if (activity === 'weekly' || activity === 'daily') {
      links.push({
        href: '/sweat-rate-calculator',
        label: 'Calculate your sweat rate',
        hint: 'Match fluids to workout losses',
      })
      links.push({
        href: '/guides/electrolyte-water-every-day',
        label: 'Do you need electrolytes?',
        hint: 'Sodium guidance for heavy sweat',
      })
    }
    if (sex === 'female') {
      links.push({
        href: '/guides/water-intake-pregnancy',
        label: 'Pregnant or breastfeeding?',
        hint: 'See NASEM pregnancy targets',
      })
    }

    const defaults = [
      {
        href: '/water-bottle-calculator',
        label: 'Convert to bottle refills',
        hint: 'See refills per day & hourly pace',
      },
      {
        href: '/water-intake-by-weight',
        label: 'Water intake by weight',
        hint: 'Interactive weight chart & slider',
      },
      {
        href: '/urine-color-chart',
        label: 'Check urine color chart',
        hint: '8-shade Armstrong hydration check',
      },
      {
        href: '/guides/how-many-glasses-of-water-a-day',
        label: 'How many glasses a day?',
        hint: '8×8 myth vs. NASEM guidelines',
      },
    ]

    for (const item of defaults) {
      if (links.length >= 4) break
      if (!links.some((l) => l.href === item.href)) {
        links.push(item)
      }
    }

    return links.slice(0, 4)
  }, [liters, activity, sex])

  const translations = useMemo(
    () => [
      { label: 'cups', value: formatVolume(mlToCups(ml), 0) },
      {
        label: '× 300 ml glasses',
        value: formatVolume(mlToGlasses(ml, 300), 1),
      },
      { label: '× 750 ml bottles', value: formatVolume(mlToBottles(ml), 1) },
    ],
    [ml]
  )

  const weightDisplay = units === 'metric' ? weightKg : kgToLb(weightKg)
  const heightDisplay = units === 'metric' ? heightCm : cmToIn(heightCm)

  return (
    <section
      id="calculator"
      className="bg-linear-to-br relative scroll-mt-16 overflow-x-clip from-mist to-ice dark:from-paper dark:to-paper-2"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-5 py-8 md:px-8 md:py-14 lg:grid-cols-12 lg:gap-5">
        {/* Copy */}
        <div className="min-w-0 lg:col-span-4">
          <h1 className="font-heading text-4xl font-bold leading-none tracking-tight text-ink sm:text-5xl xl:text-6xl">
            <span className="text-teal-700 mb-4 block font-sans text-xs font-bold uppercase tracking-widest dark:text-aqua">
              Water Intake Calculator
            </span>
            <span>How Much Water Should You Drink a Day?</span>
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink-2 md:text-lg">
            Adjust your details to see your daily water estimate in litres,
            cups, glasses and bottles.
          </p>

          {/* Unit toggle */}
          <div className="mt-5 inline-flex rounded-xl border border-rule bg-foam p-1 dark:bg-surface">
            {(['metric', 'us'] as UnitSystem[]).map((u) => (
              <button
                key={u}
                type="button"
                aria-pressed={units === u}
                onClick={() => setUnits(u)}
                className={cn(
                  'duration-[var(--dur-short)] rounded-lg px-5 py-3 font-measure text-xs uppercase tracking-wider transition-[background-color,color]',
                  units === u
                    ? 'bg-deep-ink text-foam dark:bg-accent dark:text-accent-ink'
                    : 'text-ink-2 hover:text-ink'
                )}
              >
                {u === 'metric' ? 'Metric' : 'US'}
              </button>
            ))}
          </div>
        </div>

        {/* Living measure */}
        <div className="order-last flex min-w-0 justify-center lg:order-none lg:col-span-3">
          <LivingWaterMeasure ml={ml} size="lg" />
        </div>

        {/* Tactile controls */}
        <div className="min-w-0 space-y-5 rounded-3xl border border-rule bg-surface p-5 shadow-sm sm:p-7 lg:col-span-5">
          <p className="flex items-center justify-between border-b border-rule pb-3 font-heading text-lg lg:hidden">
            Daily estimate{' '}
            <output className="text-teal-700 text-2xl font-bold tabular-nums dark:text-aqua">
              {formatVolume(liters, 1)} L
            </output>
          </p>
          {/* Sex */}
          <fieldset>
            <legend className="mb-2 font-measure text-xs uppercase tracking-[0.14em] text-ink-3">
              Sex
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  ['male', 'Male'],
                  ['female', 'Female'],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={sex === value}
                  onClick={() => setSex(value)}
                  className={cn(
                    'duration-[var(--dur-short)] ease-[var(--ease-out)] rounded-xl border px-4 py-3 text-base font-semibold transition-[background-color,border-color,color,transform] active:translate-y-px',
                    sex === value
                      ? 'border-ocean bg-ocean text-foam'
                      : 'hover:border-ocean/50 border-rule bg-foam text-ink-2 hover:text-ink dark:bg-surface'
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>

          <SliderField
            label="Age"
            value={age}
            display={`${age}`}
            unit="yr"
            min={18}
            max={100}
            onChange={setAge}
          />

          <SliderField
            label="Weight"
            value={weightDisplay}
            display={`${weightDisplay}`}
            unit={units === 'metric' ? 'kg' : 'lb'}
            min={units === 'metric' ? 30 : 66}
            max={units === 'metric' ? 200 : 440}
            onChange={(v) => setWeightKg(units === 'metric' ? v : lbToKg(v))}
          />

          <SliderField
            label="Height"
            value={heightDisplay}
            display={`${heightDisplay}`}
            unit={units === 'metric' ? 'cm' : 'in'}
            min={units === 'metric' ? 140 : 55}
            max={units === 'metric' ? 210 : 83}
            onChange={(v) => setHeightCm(units === 'metric' ? v : inToCm(v))}
          />

          <fieldset>
            <legend className="mb-2 font-measure text-xs uppercase tracking-[0.14em] text-ink-3">
              Activity
            </legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {ACTIVITY_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={activity === opt.value}
                  onClick={() => setActivity(opt.value)}
                  className={cn(
                    'duration-[var(--dur-short)] whitespace-nowrap rounded-xl border px-2 py-2.5 text-sm font-semibold transition-[background-color,border-color,color,transform] active:translate-y-px sm:text-base',
                    activity === opt.value
                      ? 'border-ocean bg-ocean text-foam'
                      : 'hover:border-ocean/50 border-rule bg-foam text-ink-2 hover:text-ink dark:bg-surface'
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      </div>

      {/* Result strip */}
      <div
        id="result"
        className="bg-ice/80 border-y border-rule dark:bg-paper-2"
      >
        <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-4 py-8 md:flex-row md:items-end md:justify-between md:px-8 md:py-10">
          <div>
            <p className="font-measure text-xs uppercase tracking-[0.16em] text-ink-3">
              Your daily estimate
            </p>
            <motion.p
              key={formatVolume(liters, 1)}
              initial={reduce ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15, ease: 'easeInOut' }}
              className="mt-2 font-heading text-[clamp(3rem,8vw,5.5rem)] font-bold tabular-nums leading-none tracking-[-0.04em] text-ink"
            >
              {formatVolume(liters, 1)}
              <span className="ml-2 font-measure text-[0.35em] font-normal text-ocean dark:text-aqua">
                L
              </span>
            </motion.p>
          </div>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {translations.map((t) => (
              <li key={t.label} className="min-w-0">
                <p className="font-heading text-2xl font-bold tabular-nums text-ink md:text-3xl">
                  ≈ {t.value}
                </p>
                <p className="text-base text-ink-3">{t.label}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Dynamic contextual next-step links */}
        <div className="border-rule/70 mx-auto max-w-[1400px] border-t px-4 py-5 md:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-measure text-xs uppercase tracking-[0.16em] text-ink-3">
              Next steps for your {formatVolume(liters, 1)} L target
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {contextualLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="bg-foam/90 group rounded-xl border border-rule px-3.5 py-2.5 transition-colors hover:border-ocean dark:bg-surface"
                >
                  <span className="block text-sm font-semibold text-ink group-hover:text-ocean">
                    {item.label} →
                  </span>
                  <span className="block text-xs text-ink-3">{item.hint}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
      <WaveDivider fillClassName="fill-foam dark:fill-surface" />
    </section>
  )
}

function SliderField({
  label,
  value,
  display,
  unit,
  min,
  max,
  onChange,
}: {
  label: string
  value: number
  display: string
  unit: string
  min: number
  max: number
  onChange: (n: number) => void
}) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label className="font-measure text-xs uppercase tracking-[0.14em] text-ink-3">
          {label}
        </label>
        <p className="font-heading text-3xl font-semibold tabular-nums tracking-tight text-ink">
          {display}
          <span className="ml-1 font-measure text-sm font-normal uppercase text-ink-3">
            {unit}
          </span>
        </p>
      </div>
      <Slider
        value={[value]}
        min={min}
        max={max}
        step={1}
        onValueChange={([v]) => onChange(v)}
        aria-label={label}
        className="w-full"
      />
    </div>
  )
}
