'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowUpRight,
  Heartbeat,
  PersonSimpleRun,
  Sun,
} from '@phosphor-icons/react/ssr'

import { calculateWaterIntakeMl } from '@/lib/water-intake'

const activityLevels = [
  ['rare', 'Low'],
  ['occasional', 'Moderate'],
  ['weekly', 'High'],
  ['daily', 'Very high'],
] as const

const factors = [
  {
    icon: PersonSimpleRun,
    title: 'Movement',
    text: 'Longer, harder workouts usually mean more sweat. Compare your weight before and after a session to estimate fluid loss.',
    href: '/sweat-rate-calculator',
    link: 'Measure sweat rate',
  },
  {
    icon: Sun,
    title: 'Heat & environment',
    text: 'Heat and humidity can increase sweating even at rest. Dry air, altitude and long flights can also affect fluid loss.',
    href: '/guides/dehydration',
    link: 'Recognize dehydration',
  },
  {
    icon: Heartbeat,
    title: 'Health & life stage',
    text: 'Pregnancy, breastfeeding, fever and some medications change fluid needs. Follow your clinician’s advice if you have a fluid restriction.',
    href: '/guides/water-intake-pregnancy',
    link: 'Pregnancy & breastfeeding',
  },
]

export function WaterFactors() {
  const [weight, setWeight] = useState(70)
  return (
    <section className="bg-paper text-ink" aria-labelledby="factors-heading">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-aqua">
          Personal factors
        </p>
        <h2
          id="factors-heading"
          className="font-heading text-3xl font-bold leading-tight tracking-tight md:text-4xl"
        >
          What changes your water needs?
        </h2>
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="min-w-0 rounded-3xl border border-rule bg-surface p-5 sm:p-8">
            <h3 className="font-heading text-2xl font-bold tracking-tight">
              Body weight &amp; activity
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">
              Move the slider to compare daily estimates for a 30-year-old man,
              175 cm tall, at four activity levels.
            </p>
            <label
              className="mt-6 flex items-center justify-between font-semibold"
              htmlFor="example-weight"
            >
              Example weight
              <span className="font-heading text-2xl tabular-nums text-teal-700 dark:text-aqua">
                {weight} kg
              </span>
            </label>
            <input
              id="example-weight"
              type="range"
              min="40"
              max="130"
              value={weight}
              aria-valuetext={`${weight} kilograms`}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="h-10 w-full cursor-pointer accent-teal-700 dark:accent-aqua"
            />
            <ul
              aria-label="Estimated litres per day by activity level"
              className="mt-3 space-y-4"
            >
              {activityLevels.map(([activity, label]) => {
                const litres =
                  calculateWaterIntakeMl({
                    gender: 'male',
                    age: 30,
                    height: 175,
                    weight,
                    activity,
                  }) / 1000
                return (
                  <li
                    key={activity}
                    className="flex items-center gap-3 text-sm"
                  >
                    <span className="w-16 shrink-0">{label}</span>
                    <div
                      aria-hidden
                      className="h-4 flex-1 overflow-hidden rounded-full bg-paper-2"
                    >
                      <div
                        className="bg-linear-to-r h-full origin-left rounded-full from-teal-700 to-teal-400 motion-safe:transition-transform"
                        style={{ transform: `scaleX(${litres / 4.5})` }}
                      />
                    </div>
                    <span className="w-12 text-right font-semibold tabular-nums">
                      {litres.toFixed(1)} L
                    </span>
                  </li>
                )
              })}
            </ul>
            <p className="mt-6 border-t border-rule pt-4 text-sm leading-relaxed text-ink-2">
              This example uses the calculator’s formula.{' '}
              <Link
                href="/#calculator"
                className="font-semibold text-teal-700 underline underline-offset-4 dark:text-aqua"
              >
                Use your own details
              </Link>
            </p>
          </div>
          <div className="divide-y divide-rule">
            {factors.map(({ icon: Icon, title, text, href, link }) => (
              <div key={href} className="flex gap-4 py-5 first:pt-0 last:pb-0">
                <Icon
                  weight="duotone"
                  size={32}
                  aria-hidden
                  className="shrink-0 text-teal-700 dark:text-aqua"
                />
                <div>
                  <h3 className="font-heading text-xl font-bold">{title}</h3>
                  <p className="mt-1 leading-relaxed text-ink-2">{text}</p>
                  <Link
                    href={href}
                    className="group mt-2 inline-flex items-center gap-1 text-sm font-bold text-teal-700 hover:underline dark:text-aqua"
                  >
                    {link}
                    <ArrowUpRight className="link-arrow" aria-hidden />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
