import type { Metadata } from 'next'
import Link from 'next/link'

import { siteConfig } from '@/config/site'
import { absoluteUrl } from '@/lib/utils'
import { GuideReading } from '@/components/guide/GuideReading'
import {
  MAYO_WATER_URL,
  NATIONAL_ACADEMIES_WATER_URL,
} from '@/components/home/HomeSourcesFaq'
import FaqJsonLd from '@/components/StructuredData/FaqJsonLd'

const PATH = '/guides/gallon-of-water-a-day'
const title = 'Is a Gallon of Water a Day Safe or Too Much? | Water a Day'
const description =
  'A US gallon is 128 fl oz (3.79 L). Learn who may need close to a gallon a day, kidney excretion limits, hyponatremia risks, and safer ways to pace fluids.'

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
    question: 'Is drinking a gallon of water a day safe for healthy adults?',
    answer:
      'For many healthy, active adults—especially larger men or people sweating in hot weather—drinking up to a gallon (128 fl oz / 3.79 L) spread evenly across 16 waking hours is generally tolerated by healthy kidneys. However, most sedentary or smaller adults do not need a full gallon of plain water because food already supplies ~20% of daily water.',
  },
  {
    question: 'When is a gallon of water a day too much?',
    answer:
      'A gallon can be excessive if you are small-framed and sedentary, if you drink large portions rapidly (approaching the kidney excretion limit of ~0.8 to 1.0 L per hour), or if you have kidney disease, heart failure, liver disease, or a clinician-prescribed fluid restriction.',
  },
  {
    question: 'How does a gallon compare to NASEM daily water guidelines?',
    answer:
      'One US gallon is 3.785 liters—almost identical to the National Academies adequate intake for adult men (3.7 L) and breastfeeding women (3.8 L) for TOTAL water, which already includes roughly 0.7 L of water from food.',
  },
  {
    question: 'How many bottles is a gallon of water?',
    answer:
      'A US gallon (128 oz) equals 7.6 standard 16.9 oz bottles, 5.3 bottles of 24 oz, 4.0 bottles of 32 oz, or 3.2 refills of a 40 oz tumbler.',
  },
] as const

const linkProps = { target: '_blank', rel: 'noopener noreferrer' } as const

export default function GuideBody() {
  return (
    <GuideReading>
      <FaqJsonLd faqs={faqs} />

      <h2 id="putting-128-ounces-in-context">Putting 128 ounces in context</h2>
      <p>
        The{' '}
        <a href={NATIONAL_ACADEMIES_WATER_URL} {...linkProps}>
          National Academies
        </a>{' '}
        set adequate <strong>total water</strong> intake at{' '}
        <strong>3.7 L (125 oz)</strong> for adult men and{' '}
        <strong>2.7 L (91 oz)</strong> for adult women. Because roughly 20% of
        that total comes from moisture in food, drinking a full 128 oz gallon of
        plain water on top of normal meals puts total water closer to 4.5
        liters.
      </p>
      <p>
        That amount makes practical sense for larger adults doing heavy physical
        work or endurance training in warm weather, and for some breastfeeding
        parents. For a smaller, desk-based adult, forcing a gallon mainly means
        constant bathroom trips—with no proven extra health benefit.
      </p>

      <h2 id="pace-matters-more-than-the-daily-total">
        Pace matters more than the daily total
      </h2>
      <p>
        Healthy adult kidneys can excrete roughly{' '}
        <strong>0.8 to 1.0 liters (27–34 fl oz) per hour</strong> at maximum
        output. Spreading 128 oz evenly across 16 waking hours is only 8 oz (237
        mL) per hour—well within normal kidney capacity. Trouble starts when
        people fall behind on a &quot;gallon challenge&quot; and chug several
        liters in an hour or two, which can dilute blood sodium and trigger{' '}
        <Link href="/guides/drinking-too-much-water">
          hyponatremia (water intoxication)
        </Link>
        .
      </p>

      <h2 id="who-should-skip-a-gallon-a-day-goal">
        Who should skip a gallon-a-day goal
      </h2>
      <ul>
        <li>
          Anyone with chronic kidney disease, heart failure, liver cirrhosis, or
          a doctor-prescribed fluid restriction.
        </li>
        <li>
          Anyone taking medications that affect sodium balance (such as certain
          thiazide diuretics or SSRIs) without clinician sign-off.
        </li>
        <li>
          Smaller or sedentary adults whose thirst and{' '}
          <Link href="/urine-color-chart">pale yellow urine</Link> show they are
          already hydrated on 2–2.5 liters of fluids.
        </li>
      </ul>
      <p>
        Instead of picking a round social-media number, estimate your actual
        needs with the{' '}
        <Link href="/#calculator">daily water intake calculator</Link> and break
        it into calm refills on the{' '}
        <Link href="/water-bottle-calculator">water bottle calculator</Link>.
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
          <a href={NATIONAL_ACADEMIES_WATER_URL} {...linkProps}>
            National Academies, Dietary Reference Intakes for Water
          </a>{' '}
          (2004).
        </li>
        <li>
          <a href={MAYO_WATER_URL} {...linkProps}>
            Mayo Clinic, Water: How much should you drink every day?
          </a>
        </li>
      </ul>
      <p>
        Last reviewed 27 December 2026. Informational only, not medical
        advice—consult a clinician if you have kidney, heart, or
        fluid-restriction conditions.
      </p>
    </GuideReading>
  )
}
