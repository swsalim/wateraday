'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'

import { cn } from '@/lib/utils'

import { WaterPanel } from './WaterToolLayout'

type Unit = 'us' | 'metric'

export function SweatRateCalculator() {
  const [unit, setUnit] = useState<Unit>('us')
  const [preWeight, setPreWeight] = useState<string>('165')
  const [postWeight, setPostWeight] = useState<string>('163.2')
  const [durationMin, setDurationMin] = useState<string>('60')
  const [fluidConsumed, setFluidConsumed] = useState<string>('16')
  const [urineLoss, setUrineLoss] = useState<string>('0')

  function switchUnit(next: Unit) {
    if (next === unit) return
    const metric = next === 'metric'
    const weight = (v: string) =>
      v && (metric ? Number(v) / 2.20462 : Number(v) * 2.20462).toFixed(1)
    const volume = (v: string) =>
      v &&
      (metric
        ? String(Math.round(Number(v) * 29.5735))
        : (Number(v) / 29.5735).toFixed(1))
    setPreWeight(weight)
    setPostWeight(weight)
    setFluidConsumed(volume)
    setUrineLoss(volume)
    setUnit(next)
  }

  const weightUnit = unit === 'us' ? 'lb' : 'kg'
  const fluidUnit = unit === 'us' ? 'fl oz' : 'mL'
  const fields = [
    {
      id: 'pre-weight',
      label: 'Pre-exercise weight',
      suffix: weightUnit,
      value: preWeight,
      change: setPreWeight,
      min: 0.1,
    },
    {
      id: 'post-weight',
      label: 'Post-exercise weight',
      suffix: weightUnit,
      value: postWeight,
      change: setPostWeight,
      min: 0.1,
    },
    {
      id: 'fluid-consumed',
      label: 'Fluid consumed',
      suffix: fluidUnit,
      value: fluidConsumed,
      change: setFluidConsumed,
      min: 0,
    },
    {
      id: 'urine-loss',
      label: 'Urine loss (optional)',
      suffix: fluidUnit,
      value: urineLoss,
      change: setUrineLoss,
      min: 0,
      optional: true,
    },
    {
      id: 'duration-min',
      label: 'Exercise duration',
      suffix: 'min',
      value: durationMin,
      change: setDurationMin,
      min: 1,
    },
  ].map((field) => ({
    ...field,
    invalid:
      field.value === ''
        ? !field.optional
        : Number(field.value) < field.min ||
          !Number.isFinite(Number(field.value)),
  }))
  const invalid = fields.some((field) => field.invalid)

  const stats = useMemo(() => {
    const pre = parseFloat(preWeight) || 0
    const post = parseFloat(postWeight) || 0
    const mins = Math.max(1, parseFloat(durationMin) || 60)
    const fluid = Math.max(0, parseFloat(fluidConsumed) || 0)
    const urine = Math.max(0, parseFloat(urineLoss) || 0)

    const preKg = unit === 'metric' ? pre : pre / 2.20462
    const postKg = unit === 'metric' ? post : post / 2.20462
    const fluidMl = unit === 'metric' ? fluid : fluid * 29.5735
    const urineMl = unit === 'metric' ? urine : urine * 29.5735

    const weightDiffKg = preKg - postKg
    const totalSweatMl = weightDiffKg * 1000 + fluidMl - urineMl
    const hours = mins / 60
    const sweatRateLPerHr = totalSweatMl / 1000 / hours
    const sweatRateOzPerHr = sweatRateLPerHr * 33.814
    const pctBodyWeightLost = preKg > 0 ? (weightDiffKg / preKg) * 100 : 0
    const per15MinOz = sweatRateOzPerHr / 4
    const per15MinMl = (sweatRateLPerHr * 1000) / 4

    const gainedWeight = postKg > preKg

    return {
      valid:
        totalSweatMl >= 0 &&
        Number.isFinite(sweatRateOzPerHr) &&
        Number.isFinite(pctBodyWeightLost),
      gainedWeight,
      weightDiffKg,
      sweatRateLPerHr: Math.max(0, sweatRateLPerHr),
      sweatRateOzPerHr: Math.max(0, sweatRateOzPerHr),
      totalSweatL: Math.max(0, totalSweatMl / 1000),
      pctBodyWeightLost,
      per15MinOz: Math.max(0, per15MinOz),
      per15MinMl: Math.max(0, per15MinMl),
    }
  }, [unit, preWeight, postWeight, durationMin, fluidConsumed, urineLoss])

  return (
    <section aria-label="ACSM sweat rate and fluid replacement calculator">
      <WaterPanel
        result={
          <div className="break-words">
            {!invalid && stats.gainedWeight ? (
              <div className="border-red-400/50 dark:bg-red-950/40 mb-4 rounded-xl border bg-red-50 p-4 text-sm text-red-900 dark:text-red-200">
                <strong>Weight gain during exercise detected:</strong> Finishing
                heavier than you started means fluid intake exceeded sweat
                losses. Drinking past sweat loss increases the risk of
                exercise-associated hyponatremia. Reduce your drinking pace on
                future sessions.
              </div>
            ) : null}

            {invalid ? (
              <p>
                Check the highlighted workout details to see your sweat rate.
              </p>
            ) : !stats.valid ? (
              <p>
                These measurements do not give a valid sweat loss. Check both
                weights, fluid consumed and urine loss.
              </p>
            ) : (
              <>
                <h2 className="text-xs font-bold uppercase tracking-widest text-[#087773] dark:text-[#74ede1]">
                  Sweat rate
                </h2>
                <p className="mt-1 font-heading text-6xl font-bold tracking-tight text-ink sm:text-7xl">
                  {stats.sweatRateLPerHr.toFixed(2)}{' '}
                  <span className="text-2xl">L/hr</span>
                </p>
                <p className="mt-1 text-ink-2">
                  {stats.sweatRateOzPerHr.toFixed(1)} fl oz/hr
                </p>
                <div className="mx-auto my-8 max-w-sm px-3 text-sm text-ink-2">
                  <div aria-hidden>
                    <div className="relative h-4 rounded-full bg-rule">
                      <div className="absolute inset-y-0 left-1/4 w-1/2 rounded-full bg-teal-400" />
                      <div
                        className="absolute top-1/2 size-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-surface bg-ink shadow-md"
                        style={{
                          left: `${Math.min(100, stats.sweatRateLPerHr * 50)}%`,
                        }}
                      />
                    </div>
                    <div className="mt-3 flex justify-between text-xs font-bold">
                      <span>0</span>
                      <span>0.5</span>
                      <span>1</span>
                      <span>1.5</span>
                      <span>2+</span>
                    </div>
                  </div>
                  <p className="mt-2">Typical adult range: 0.5–1.5 L/hr</p>
                </div>

                <div className="grid gap-4 border-t border-rule pt-5 text-sm text-ink-2 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-rule">
                  <div className="px-1">
                    <p>Body weight {stats.gainedWeight ? 'gained' : 'lost'}</p>
                    <p
                      className={cn(
                        'mt-1 font-heading text-2xl font-bold tabular-nums md:text-3xl',
                        stats.pctBodyWeightLost >= 2
                          ? 'text-amber-700 dark:text-amber-400'
                          : 'text-ink'
                      )}
                    >
                      {Math.abs(stats.pctBodyWeightLost).toFixed(1)}%
                    </p>
                    <p className="mt-0.5 text-xs text-ink-3">
                      {stats.gainedWeight
                        ? 'Avoid weight gain'
                        : stats.pctBodyWeightLost >= 2
                          ? 'At or above 2% ACSM threshold'
                          : 'Within <2% ACSM target'}
                    </p>
                  </div>

                  <div className="px-1">
                    <p>Every 15 min</p>
                    <p className="mt-1 font-heading text-2xl font-bold tabular-nums text-ink md:text-3xl">
                      {stats.per15MinOz.toFixed(1)}{' '}
                      <span className="text-sm font-normal">oz</span>
                    </p>
                    <p className="mt-0.5 text-xs text-ink-3">
                      ≈ {Math.round(stats.per15MinMl)} mL / 15 min
                    </p>
                  </div>

                  <div className="px-1">
                    <p>Total sweat loss</p>
                    <p className="mt-1 font-heading text-2xl font-bold tabular-nums text-ink md:text-3xl">
                      {stats.totalSweatL.toFixed(2)}{' '}
                      <span className="text-sm font-normal">L</span>
                    </p>
                    {stats.weightDiffKg > 0 && (
                      <p className="mt-1 text-sm text-ink-2">
                        Rapid recovery estimate based on net weight lost:{' '}
                        {(stats.weightDiffKg * 1.25).toFixed(2)}–
                        {(stats.weightDiffKg * 1.5).toFixed(2)} L
                      </p>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        }
        note={
          <>
            ACSM guidance: aim to prevent &gt;2% body-weight loss during
            exercise without ever gaining weight from overdrinking. For sessions
            over 60–90 minutes or salty sweat, include sodium—see{' '}
            <Link href="/guides/electrolyte-water-every-day">
              daily electrolyte water guidance
            </Link>{' '}
            and <Link href="/guides/drinking-too-much-water">hyponatremia safety</Link>
            .
          </>
        }
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#087773] dark:text-[#74ede1]">
            ACSM sweat-rate formula
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-ink">
            Enter your workout weigh-in details
          </h2>
        </div>
        <div
          role="group"
          aria-label="Measurement system"
          className="grid grid-cols-2 rounded-xl bg-paper p-1"
        >
          {(['us', 'metric'] as const).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => switchUnit(u)}
              aria-pressed={unit === u}
              className="cursor-pointer rounded-lg px-2 py-2 text-sm font-semibold text-ink-2 hover:text-ink aria-pressed:bg-[#087773] aria-pressed:text-white"
            >
              {u === 'us' ? 'US (lb / fl oz)' : 'Metric (kg / mL)'}
            </button>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map(
            ({ id, label, suffix, value, change, min, optional, invalid }) => (
              <div key={id} className="min-w-0 last:sm:col-span-2">
                <label htmlFor={id} className="text-sm font-semibold text-ink">
                  {label}
                  <span className="sr-only"> in {suffix}</span>
                </label>
                <div className="relative mt-1">
                  <input
                    id={id}
                    type="number"
                    min={min}
                    step="any"
                    inputMode="decimal"
                    required={!optional}
                    value={value}
                    onChange={(e) => change(e.target.value)}
                    aria-invalid={invalid}
                    aria-describedby={invalid ? `${id}-error` : undefined}
                    className="aria-invalid:border-rose-500 w-full rounded-xl border border-rule bg-paper py-2 pl-3 pr-14 font-heading text-xl font-bold tabular-nums text-ink focus:outline-2 focus:outline-focus"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-ink-2"
                  >
                    {suffix}
                  </span>
                </div>
                {invalid && (
                  <p
                    id={`${id}-error`}
                    className="mt-1 text-sm text-rose-700 dark:text-rose-300"
                  >
                    Enter at least {min} {suffix}.
                  </p>
                )}
              </div>
            )
          )}
        </div>
      </WaterPanel>
    </section>
  )
}
