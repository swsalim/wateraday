'use client'

import { useState } from 'react'
import Link from 'next/link'

import { cn } from '@/lib/utils'

import { WaterPanel } from './WaterToolLayout'

type Shade = {
  level: number
  name: string
  hex: string
  status: string
  tone: 'good' | 'caution' | 'alert'
  summary: string
  action: string
}

const ARMSTRONG_SHADES: Shade[] = [
  {
    level: 1,
    name: 'Very pale straw',
    hex: '#F9F6D0',
    status: 'Well hydrated',
    tone: 'good',
    summary:
      'Very dilute urine. Usually indicates strong hydration, though consistently colorless urine paired with frequent urination can mean you are drinking more than you need.',
    action: 'Drink to thirst; no need to force extra water.',
  },
  {
    level: 2,
    name: 'Pale straw yellow',
    hex: '#F3EB9C',
    status: 'Well hydrated',
    tone: 'good',
    summary:
      'Typical of well-hydrated adults on the validated 8-point Armstrong urine color scale.',
    action: 'Keep up your normal steady sipping routine.',
  },
  {
    level: 3,
    name: 'Light transparent yellow',
    hex: '#EBD96B',
    status: 'Adequately hydrated',
    tone: 'good',
    summary:
      'Within the normal hydrated range (shades 1–3 on the Armstrong scale).',
    action: 'Continue drinking water with meals and when thirsty.',
  },
  {
    level: 4,
    name: 'Medium yellow',
    hex: '#DFC13C',
    status: 'Mildly under-hydrated',
    tone: 'caution',
    summary:
      'Often seen first thing in the morning or after a few hours without fluids.',
    action: 'Drink a glass of water (8–12 oz / 250–350 mL) over the next hour.',
  },
  {
    level: 5,
    name: 'Dark yellow',
    hex: '#CE9F22',
    status: 'Mild dehydration likely',
    tone: 'caution',
    summary:
      'Concentrated urine suggesting fluid intake has lagged behind losses.',
    action:
      'Drink 16–20 oz (500–600 mL) of water steadily over the next 1–2 hours.',
  },
  {
    level: 6,
    name: 'Amber yellow',
    hex: '#B77D16',
    status: 'Moderately dehydrated',
    tone: 'alert',
    summary:
      'Noticeably concentrated urine. May be accompanied by thirst, dry mouth, or mild headache.',
    action:
      'Rehydrate steadily with water; include electrolytes if you have been sweating heavily.',
  },
  {
    level: 7,
    name: 'Deep amber',
    hex: '#996012',
    status: 'Dehydrated',
    tone: 'alert',
    summary:
      'Strongly concentrated urine. If this persists despite drinking water, check for other symptoms.',
    action:
      'Prioritize steady fluid replacement now. Seek medical care if you feel dizzy, confused, or cannot keep fluids down.',
  },
  {
    level: 8,
    name: 'Brownish amber',
    hex: '#7A4610',
    status: 'Severe dehydration or medical sign',
    tone: 'alert',
    summary:
      'Very dark urine can signal significant dehydration, but brown or tea-colored urine can also be caused by liver conditions, rhabdomyolysis, or certain medications.',
    action:
      'Begin sipping fluids if you feel well, and seek prompt medical evaluation if urine stays dark brown or you have pain, fever, or dizziness.',
  },
]

export function UrineColorChecker() {
  const [selected, setSelected] = useState<number>(2)
  const shade =
    ARMSTRONG_SHADES.find((s) => s.level === selected) ?? ARMSTRONG_SHADES[1]

  return (
    <section aria-label="Interactive 8-shade Armstrong urine color hydration checker">
      <WaterPanel
        result={
          <>
            <svg
              aria-hidden
              viewBox="0 0 100 120"
              className="mx-auto mb-4 h-24 sm:h-32"
            >
              <path
                d="M50 5C44 20 9 55 9 74a41 41 0 0 0 82 0C91 55 56 20 50 5Z"
                fill={shade.hex}
                stroke="#7A4610"
                strokeOpacity=".25"
              />
              <path
                d="M23 71Q23 87 36 95"
                fill="none"
                stroke="white"
                strokeOpacity=".7"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
            <p className="text-sm font-semibold text-ink-2">
              Shade {shade.level}: {shade.name}
            </p>
            <h2
              className={cn(
                'mt-2 text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl',
                shade.tone === 'good' && 'text-[#087773] dark:text-[#74ede1]',
                shade.tone === 'caution' &&
                  'text-amber-800 dark:text-amber-300',
                shade.tone === 'alert' && 'text-red-800 dark:text-red-300'
              )}
            >
              {shade.status}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-2">
              {shade.summary}
            </p>
            <p className="mt-5 border-t border-rule pt-4 text-sm leading-relaxed text-ink">
              <strong className="block">Suggested next step</strong>{' '}
              {shade.action}
            </p>
          </>
        }
        note={
          <>
            <strong className="text-ink">Important medical note:</strong>{' '}
            B-complex vitamins (riboflavin), prenatal vitamins, beets,
            blackberries, and some medications change urine color regardless of
            hydration.{' '}
            <strong>
              Red, pink, cloudy, foamy, or persistent dark-brown urine
            </strong>{' '}
            is not a normal dehydration sign—contact a clinician promptly. See{' '}
            <Link href="/guides/dehydration">
              dehydration signs &amp; when to get help
            </Link>{' '}
            or{' '}
            <Link href="/guides/water-intake-pregnancy">
              pregnancy hydration guidelines
            </Link>
            .
          </>
        }
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#087773] dark:text-[#74ede1]">
            Interactive 8-shade scale
          </p>
          <h2 className="mt-2 text-balance font-heading text-2xl font-bold tracking-tight text-ink">
            Tap the shade closest to your urine color
          </h2>
        </div>
        <fieldset>
          <legend className="sr-only">Urine color shades 1 to 8</legend>
          <div className="grid grid-cols-4 gap-3">
            {ARMSTRONG_SHADES.map((item) => (
              <label key={item.level} className="cursor-pointer">
                <input
                  type="radio"
                  name="urine-shade"
                  className="peer sr-only"
                  checked={item.level === selected}
                  onChange={() => setSelected(item.level)}
                  aria-label={`Shade ${item.level}: ${item.name} — ${item.status}`}
                />
                <span className="block rounded-xl border border-rule p-1 text-center text-sm font-bold text-ink hover:border-[#087773] peer-checked:border-[#087773] peer-checked:bg-[#087773] peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus">
                  <span
                    className="border-black/10 mb-1 block h-14 rounded-lg border sm:h-20"
                    style={{ backgroundColor: item.hex }}
                  />
                  {item.level === selected && <span aria-hidden>✓ </span>}
                  {item.level}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <p className="text-sm leading-relaxed text-ink-2">
          Check in natural light when possible. Toilet bowl water slightly
          dilutes color.
        </p>
      </WaterPanel>
    </section>
  )
}
