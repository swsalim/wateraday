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

const PATH = '/guides/how-many-glasses-of-water-a-day'
const title = 'How Many Glasses of Water a Day? (8×8 Rule) | Water a Day'
const description =
  'How many 8-oz glasses of water you actually need per day: why the 8×8 rule is only a rough shortcut, NASEM adequate intakes, and how 64 oz compares.'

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
    question: 'Is 8 glasses (64 oz) of water a day enough for everyone?',
    answer:
      'Not necessarily. Eight 8-oz glasses (64 fl oz / 1.89 L) is close to the beverage portion of the National Academies adequate intake for many women (about 9 cups of beverages plus water from food), but smaller than the beverage average for men (about 13 cups) or anyone exercising in warm weather.',
  },
  {
    question: 'How much is 64 oz of water in liters and bottles?',
    answer:
      '64 US fluid ounces equals 1.89 liters (half a US gallon), which is about 3.8 standard 16.9 oz (500 mL) water bottles or two 32 oz bottles.',
  },
  {
    question: 'How many glasses of water do NASEM guidelines recommend?',
    answer:
      'The National Academies set adequate total water intake at about 15.5 US cups (3.7 L) per day for men and 11.5 US cups (2.7 L) per day for women. Because food supplies roughly 20% of total water, beverages account for around 13 cups for men and 9 cups for women.',
  },
  {
    question: 'Do I have to count every glass to stay hydrated?',
    answer:
      'Most healthy adults do not need strict counting. Mayo Clinic recommends using thirst and pale yellow urine as day-to-day checks, and drinking extra during heat, illness, or workouts.',
  },
] as const

const linkProps = { target: '_blank', rel: 'noopener noreferrer' } as const

export default function GuideBody() {
  return (
    <GuideReading>
      <FaqJsonLd faqs={faqs} />
      <h2 id="eight-by-eight">The 8×8 rule</h2>
      <p>
        You’ve probably heard the advice: drink eight 8-ounce glasses of water
        every day. That’s about 2 liters — the famous 8×8 rule. But where did it
        come from, and is it right for everyone?
      </p>
      <p>
        Eight glasses (64 fl oz, or 1.89 L) is an easy number to remember, not a
        clinical prescription. The rule’s origins are unclear. One possible
        source is a 1945 US Food and Nutrition Board estimate of roughly 2.5
        liters of daily water. The very next sentence noted that prepared foods
        already contained much of that water.
      </p>

      <h2 id="science">What the science says</h2>
      <p>
        The National Academies’ adequate intakes work out to roughly{' '}
        <strong>9 glasses of beverages for women and 13 for men</strong> per
        day. Those figures include coffee, tea, milk and other drinks, not just
        plain water.
      </p>
      <figure className="space-y-4 border-y border-rule py-5">
        {(
          [
            ['8×8 rule', 8],
            ['Women', 9],
            ['Men', 13],
          ] as const
        ).map(([label, count]) => (
          <div key={label}>
            <p className="mb-1.5 text-sm font-semibold">
              {label} · {count} glasses
            </p>
            <div aria-hidden className="grid-cols-13 grid max-w-md gap-1">
              {Array.from({ length: count }, (_, i) => (
                <svg key={i} viewBox="0 0 24 30">
                  <path d="M3 9Q9 7 12 9T21 9L18 27H6Z" fill="#49d0cb" />
                  <path
                    d="M2 2H22L18 27Q12 29 6 27Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
              ))}
            </div>
          </div>
        ))}
        <figcaption className="text-sm text-ink-3">
          Each glass represents 8 US fluid ounces (237 mL).
        </figcaption>
      </figure>
      <h3>NASEM adequate intakes translated into 8-oz glasses</h3>
      <p>
        Because about 20% of daily water comes from moisture in fruits,
        vegetables, soups, and meals, it helps to separate{' '}
        <strong>total water</strong> from <strong>beverages alone</strong>:
      </p>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm [&_td]:p-2 [&_th]:p-2 [&_tr]:border-b [&_tr]:border-rule">
          <caption className="sr-only">
            National Academies daily water guidelines in 8-oz glasses
          </caption>
          <thead>
            <tr>
              <th>Group</th>
              <th>Total water (food + drinks)</th>
              <th>Beverages (~80%)</th>
              <th>In 8-oz glasses (drinks)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Adult women</td>
              <td>2.7 L (91 fl oz)</td>
              <td>~2.2 L (73 fl oz)</td>
              <td>~9 glasses</td>
            </tr>
            <tr>
              <td>Adult men</td>
              <td>3.7 L (125 fl oz)</td>
              <td>~3.0 L (101 fl oz)</td>
              <td>~12.5–13 glasses</td>
            </tr>
            <tr>
              <td>Pregnancy</td>
              <td>3.0 L (101 fl oz)</td>
              <td>~2.3 L (78 fl oz)</td>
              <td>~10 glasses</td>
            </tr>
            <tr>
              <td>Breastfeeding</td>
              <td>3.8 L (128 fl oz)</td>
              <td>~3.1 L (105 fl oz)</td>
              <td>~13 glasses</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="factors">Factors that change your needs</h2>
      <p>
        A long run on a hot day can change how much you need more than the size
        of your glass. You lose water through sweat, and fever, vomiting or
        diarrhea can increase losses too. Pregnancy and breastfeeding also
        change your baseline.
      </p>
      <h2 id="signs">Signs you’re drinking enough</h2>
      <p>
        For most healthy adults, rarely feeling thirsty and passing pale yellow
        urine are useful clues. Vitamins and some medicines can change urine
        color, so use the{' '}
        <Link href="/urine-color-chart">urine color chart</Link> as a rough
        check, not a diagnosis.
      </p>
      <h2 id="habits">Simple ways to stay hydrated</h2>
      <p>
        Try a glass with each meal and keep a bottle nearby between meals.
        Measure your usual glass once: a 16-oz tumbler holds two standard
        glasses.
      </p>
      <h3>How much is 64 oz of water in real containers?</h3>
      <p>
        If your goal is 64 oz (or higher), counting small glasses gets tedious
        fast. 64 US fluid ounces equals:
      </p>
      <ul>
        <li>8 standard 8-oz glasses (half a US gallon / 1.89 L)</li>
        <li>3.8 disposable 16.9 oz (500 mL) water bottles</li>
        <li>2.7 fills of a 24 oz sport bottle</li>
        <li>2 fills of a 32 oz bottle, or 1.6 fills of a 40 oz tumbler</li>
      </ul>
      <p>
        Use the{' '}
        <Link href="/water-bottle-calculator">water bottle calculator</Link> to
        turn any daily goal into exact refills, or calculate a personalized
        baseline on the{' '}
        <Link href="/#calculator">daily water intake calculator</Link> and{' '}
        <Link href="/water-intake-by-weight">water intake by weight chart</Link>
        .
      </p>

      <h2 id="faq">Frequently asked questions</h2>
      {faqs.map((faq) => (
        <div key={faq.question}>
          <h3>{faq.question}</h3>
          <p className="mt-2">{faq.answer}</p>
        </div>
      ))}

      <h2 id="references">References</h2>
      <ul>
        <li>
          <a href="https://pubmed.ncbi.nlm.nih.gov/12376390/" {...linkProps}>
            Heinz Valtin, “Drink at least eight glasses of water a day.” Really?
            Is there scientific evidence for “8 × 8”?
          </a>{' '}
          (2002).
        </li>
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
        Informational only, not medical advice—consult a clinician if you have
        kidney, heart, or fluid-restriction conditions.
      </p>
    </GuideReading>
  )
}
