import type { Metadata } from 'next'
import Link from 'next/link'

import { siteConfig } from '@/config/site'
import { absoluteUrl } from '@/lib/utils'
import { GuideReading } from '@/components/guide/GuideReading'
import FaqJsonLd from '@/components/StructuredData/FaqJsonLd'

const PATH = '/guides/electrolyte-water-every-day'
const title = 'Can You Drink Electrolyte Water Every Day? | Water a Day'
const description =
  'When daily electrolyte water helps, how sodium packets compare to AHA and WHO limits, and who should stick to plain water instead.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl(PATH) },
  openGraph: {
    title,
    description,
    url: absoluteUrl(PATH),
    type: 'article',
  },
  twitter: {
    title,
    description,
    card: 'summary_large_image',
    creator: siteConfig.creator,
  },
}

const faqs = [
  {
    question: 'Is it safe to drink electrolyte water every day?',
    answer:
      'For healthy adults with normal kidney function and blood pressure, one low-to-moderate sodium electrolyte drink a day is generally safe—especially if you sweat heavily. However, most people who eat regular meals already get plenty of sodium, potassium, and magnesium from food and do not need daily electrolyte packets.',
  },
  {
    question: 'How much sodium is in popular electrolyte packets?',
    answer:
      'Commercial electrolyte mixes range widely—from roughly 200–300 mg of sodium per serving in light sports mixes up to 500–1,000 mg per packet in high-sodium athlete formulas. For context, the American Heart Association recommends keeping total daily sodium below 2,300 mg (ideally 1,500 mg for many adults).',
  },
  {
    question:
      'When does electrolyte water actually work better than plain water?',
    answer:
      'Electrolytes are most useful during prolonged or intense exercise lasting over 60–90 minutes, heavy sweating in hot and humid weather, or when replacing losses from vomiting or diarrhea (where WHO oral rehydration solutions are the clinical standard).',
  },
  {
    question: 'Who should avoid daily high-sodium electrolyte drinks?',
    answer:
      'People with high blood pressure, chronic kidney disease, heart failure, or anyone on a sodium- or potassium-restricted diet should check with their clinician before using daily electrolyte supplements.',
  },
] as const

export default function GuideBody() {
  return (
    <GuideReading>
      <FaqJsonLd faqs={faqs} />

      <h2 id="the-sodium-context-most-labels-gloss-over">
        The sodium context most labels gloss over
      </h2>
      <p>
        Electrolytes—primarily sodium, potassium, chloride, and magnesium—help
        regulate fluid balance and nerve signaling. What marketing rarely
        emphasizes is that standard diets already contain ample sodium. The{' '}
        <strong>American Heart Association (AHA)</strong> advises keeping total
        daily sodium under <strong>2,300 mg/day</strong> (and moving toward
        1,500 mg/day for most adults, especially those with elevated blood
        pressure), while the <strong>World Health Organization (WHO)</strong>{' '}
        recommends under <strong>2,000 mg/day</strong>.
      </p>
      <p>
        A single high-sodium electrolyte packet (500–1,000 mg sodium) can use up
        a quarter to nearly half of your daily sodium budget before you eat
        lunch.
      </p>

      <h2 id="when-daily-electrolytes-make-sense-vs-when-plain-water-wins">
        When daily electrolytes make sense vs. when plain water wins
      </h2>
      <ul>
        <li>
          <strong>Make sense:</strong> Workouts longer than 60–90 minutes, heavy
          outdoor labor in heat, salty sweaters (white salt streaks on skin or
          clothing), or recovery from vomiting/diarrhea using a balanced oral
          rehydration formula. Measure your actual sweat loss first with the{' '}
          <Link href="/sweat-rate-calculator">sweat rate calculator</Link>.
        </li>
        <li>
          <strong>Plain water wins:</strong> Sedentary office days, light walks,
          or short workouts under an hour when you are eating normal meals.
        </li>
      </ul>

      <h2 id="what-about-diy-sea-salt-electrolyte-water">
        What about DIY sea salt electrolyte water?
      </h2>
      <p>
        Adding a small pinch of salt (about ⅛ teaspoon ≈ 290 mg sodium) and a
        splash of citrus juice to 16–24 oz of water can lightly replace sweat
        sodium for healthy athletes at a fraction of the cost of packets. Sea
        salt and table salt are both primarily sodium chloride, so measure
        carefully rather than pouring freely. For severe illness dehydration,
        use a standardized <strong>WHO oral rehydration solution (ORS)</strong>{' '}
        packet rather than guessing at kitchen ratios, and read our{' '}
        <Link href="/guides/dehydration">
          dehydration signs and rehydration guide
        </Link>
        .
      </p>

      <h2 id="who-should-check-with-a-clinician-first">
        Who should check with a clinician first
      </h2>
      <p>
        Consult your doctor before drinking electrolyte mixes regularly if you
        have hypertension, chronic kidney disease, heart failure, or take ACE
        inhibitors, ARBs, or potassium-sparing diuretics (where extra potassium
        or sodium can be unsafe).
      </p>

      <h2 id="frequently-asked-questions">Frequently asked questions</h2>
      {faqs.map((faq) => (
        <div key={faq.question}>
          <h3>{faq.question}</h3>
          <p>{faq.answer}</p>
        </div>
      ))}

      <h2 id="sources">Sources</h2>
      <ul>
        <li>
          American Heart Association (AHA). How much sodium should I eat per
          day? (&lt;2,300 mg/day limit; 1,500 mg/day ideal for most adults).
        </li>
        <li>
          World Health Organization (WHO). Sodium reduction guideline (&lt;2,000
          mg/day) and Oral Rehydration Salts (ORS) clinical formulation.
        </li>
        <li>
          American College of Sports Medicine (ACSM) Position Stand: Exercise
          and Fluid Replacement (2007).
        </li>
      </ul>
      <p>
        Last reviewed 27 December 2026. Informational only, not medical
        advice—consult a clinician if you have kidney, heart, blood pressure, or
        fluid-restriction conditions.
      </p>
    </GuideReading>
  )
}
