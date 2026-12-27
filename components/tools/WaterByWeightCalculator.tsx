'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'

import { presetStyle, WaterIllustration, WaterPanel } from './WaterToolLayout'

type Unit = 'lb' | 'kg'
type ActivityLevel = 'sedentary' | 'moderate' | 'active' | 'intense'

const ACTIVITY_LEVELS: {
  id: ActivityLevel
  label: string
  extraOz: number
  note: string
}[] = [
  {
    id: 'sedentary',
    label: 'Sedentary',
    extraOz: 0,
    note: 'Desk work, light walking',
  },
  {
    id: 'moderate',
    label: 'Moderate',
    extraOz: 12,
    note: '30 min moderate exercise',
  },
  {
    id: 'active',
    label: 'Active',
    extraOz: 24,
    note: '60 min workout or warm day',
  },
  {
    id: 'intense',
    label: 'Intense',
    extraOz: 36,
    note: 'Heavy training or hot climate',
  },
]

export function WaterByWeightCalculator() {
  const [unit, setUnit] = useState<Unit>('lb')
  const [weightLb, setWeightLb] = useState(160)
  const [activity, setActivity] = useState<ActivityLevel>('moderate')

  const weightKg = Math.round(weightLb / 2.20462)
  const displayWeight = unit === 'lb' ? weightLb : weightKg

  const result = useMemo(() => {
    const baseOz = weightLb * 0.5
    const extraOz = ACTIVITY_LEVELS.find((a) => a.id === activity)?.extraOz ?? 0
    const totalOz = Math.round(baseOz + extraOz)
    const liters = totalOz * 0.0295735
    const cups = totalOz / 8
    const bottles24 = totalOz / 24
    return {
      totalOz,
      liters: liters.toFixed(1),
      cups: cups.toFixed(1),
      bottles24: bottles24.toFixed(1),
      baseOz: Math.round(baseOz),
      extraOz,
    }
  }, [weightLb, activity])

  return (
    <section aria-label="Interactive water intake by weight calculator">
      <WaterPanel
        result={
          <>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#087773] dark:text-[#74ede1]">
              Daily target
            </h2>
            <p className="mt-1 font-heading text-6xl font-bold tracking-tight text-ink sm:text-7xl">
              {result.totalOz} <span className="text-2xl">fl oz</span>
            </p>
            <WaterIllustration count={result.totalOz / 8} />
            <dl className="grid grid-cols-3 divide-x divide-rule border-t border-rule pt-4 text-sm text-ink-2">
              {[
                ['Liters', `${result.liters} L`],
                ['8-oz cups', result.cups],
                ['24-oz bottles', result.bottles24],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd className="font-heading text-xl font-bold text-ink sm:text-2xl">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </>
        }
        note={
          <>
            Formula: half your body weight in pounds ({result.baseOz} fl oz)
            {result.extraOz > 0
              ? ` + ${result.extraOz} fl oz for activity`
              : ''}
            . This is a practical adult rule of thumb, not medical advice. For
            height, age and sex, use the{' '}
            <Link href="/#calculator">full daily calculator</Link> or plan
            refills with the{' '}
            <Link href="/water-bottle-calculator">water bottle calculator</Link>
            .
          </>
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-ink">
            Estimate daily water by body weight
          </h2>
          <div
            role="group"
            aria-label="Weight unit"
            className="flex rounded-xl bg-paper p-1"
          >
            {(['lb', 'kg'] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnit(u)}
                aria-pressed={unit === u}
                className="cursor-pointer rounded-lg px-3 py-2 text-sm font-semibold text-ink-2 hover:text-ink aria-pressed:bg-[#087773] aria-pressed:text-white"
              >
                {u === 'lb' ? 'Pounds (lb)' : 'Kilograms (kg)'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-baseline justify-between gap-3">
            <label htmlFor="body-weight" className="font-semibold text-ink">
              Body weight
            </label>
            <p className="font-heading text-3xl font-bold tabular-nums text-ink">
              {displayWeight} <span className="text-lg text-ink-2">{unit}</span>
            </p>
          </div>
          <input
            id="body-weight"
            type="range"
            className="block h-8 w-full cursor-pointer accent-[#087773] dark:accent-[#74ede1]"
            value={displayWeight}
            min={unit === 'lb' ? 85 : 39}
            max={unit === 'lb' ? 350 : 159}
            step={1}
            aria-valuetext={`${displayWeight} ${unit}`}
            onChange={(e) => {
              const v = e.target.valueAsNumber
              setWeightLb(unit === 'lb' ? v : Math.round(v * 2.20462))
            }}
          />
          <div className="flex justify-between text-xs text-ink-2" aria-hidden>
            <span>{unit === 'lb' ? '85 lb' : '39 kg'}</span>
            <span>{unit === 'lb' ? '350 lb' : '159 kg'}</span>
          </div>
        </div>

        <fieldset>
          <legend className="mb-3 font-semibold text-ink">
            Daily activity
          </legend>
          <div className="grid grid-cols-2 gap-2">
            {ACTIVITY_LEVELS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setActivity(opt.id)}
                aria-pressed={activity === opt.id}
                className={presetStyle}
              >
                <span className="block text-sm font-semibold">{opt.label}</span>
                <span className="block text-xs font-normal">{opt.note}</span>
                <span className="mt-1 block text-xs">
                  {opt.extraOz === 0 ? 'Baseline' : `+${opt.extraOz} fl oz`}
                </span>
              </button>
            ))}
          </div>
        </fieldset>
      </WaterPanel>
    </section>
  )
}
