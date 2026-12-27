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

const PATH = '/guides/does-coffee-tea-count-as-water'
const title = 'Does Coffee or Tea Count as Water Intake? | Water a Day'
const description =
  'Yes: moderate coffee and tea count toward daily hydration. See what NASEM, Mayo Clinic, and the 2014 PLOS ONE coffee trial say about caffeine and fluid balance.'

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
    question: 'Does coffee dehydrate you or count toward daily water intake?',
    answer:
      'Moderate coffee intake counts toward daily fluid intake and does not dehydrate habitual coffee drinkers. A 2014 randomized crossover trial in PLOS ONE (Killer et al.) found no significant difference in hydration markers between drinking four 200 mL cups of coffee per day and drinking the same volume of plain water.',
  },
  {
    question: 'Does tea count as water intake?',
    answer:
      'Yes. Both herbal tea (caffeine-free) and moderate amounts of black or green tea are over 99% water and contribute directly to your daily total water intake, consistent with National Academies and Mayo Clinic guidance.',
  },
  {
    question: 'When does caffeine have a noticeable diuretic effect?',
    answer:
      'Large acute doses of caffeine—typically above 300–400 mg at once, especially in people who do not regularly consume caffeine—can temporarily increase urine output. Even then, the fluid in the beverage still contributes net water.',
  },
  {
    question: 'Should coffee or tea replace plain water completely?',
    answer:
      'No. While coffee and tea count toward hydration, high caffeine intake can disrupt sleep, raise heart rate, or worsen reflux, and sweetened coffee or iced tea adds calories and sugar. Plain water remains the simplest default for most of your daily fluids.',
  },
] as const

const linkProps = { target: '_blank', rel: 'noopener noreferrer' } as const

export default function GuideBody() {
  return (
    <GuideReading>
      <FaqJsonLd faqs={faqs} />

      <h2 id="what-health-guidelines-and-controlled-trials-say">
        What health guidelines and controlled trials say
      </h2>
      <p>
        The{' '}
        <a href={NATIONAL_ACADEMIES_WATER_URL} {...linkProps}>
          National Academies Dietary Reference Intakes for Water
        </a>{' '}
        explicitly note that caffeinated beverages contribute to daily total
        water intake similarly to non-caffeinated drinks. The{' '}
        <a href={MAYO_WATER_URL} {...linkProps}>
          Mayo Clinic
        </a>{' '}
        likewise includes coffee, tea, milk, and water-rich foods as part of
        daily fluid intake.
      </p>
      <p>
        In a widely cited 2014 randomized crossover trial published in{' '}
        <em>PLOS ONE</em> (Killer, Blannin &amp; Jeukendrup), 50 habitual coffee
        drinkers consumed either four 200 mL cups of black coffee (providing 4
        mg/kg of caffeine) or an equal volume of water for three consecutive
        days. Blood hydration markers, urine volume, and total body water showed{' '}
        <strong>no statistically significant difference</strong> between coffee
        and water.
      </p>

      <h2 id="coffee-vs-tea-vs-plain-water-at-a-glance">
        Coffee vs. tea vs. plain water at a glance
      </h2>
      <table>
        <caption>How common drinks contribute to daily fluid intake</caption>
        <thead>
          <tr>
            <th>Beverage (8 fl oz / 240 mL)</th>
            <th>Typical caffeine</th>
            <th>Counts toward daily fluids?</th>
            <th>Practical watch-out</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Plain water</td>
            <td>0 mg</td>
            <td>Yes (100%)</td>
            <td>Best zero-calorie baseline</td>
          </tr>
          <tr>
            <td>Herbal tea (unsweetened)</td>
            <td>0 mg</td>
            <td>Yes</td>
            <td>Watch added honey or sugar</td>
          </tr>
          <tr>
            <td>Green or black tea</td>
            <td>25–50 mg</td>
            <td>Yes</td>
            <td>Mild caffeine; watch sweetened bottled teas</td>
          </tr>
          <tr>
            <td>Brewed coffee</td>
            <td>80–100 mg</td>
            <td>Yes (in moderation)</td>
            <td>Keep daily caffeine ≤400 mg (≤200 mg in pregnancy)</td>
          </tr>
        </tbody>
      </table>

      <h2 id="when-to-lean-more-on-plain-water">
        When to lean more on plain water
      </h2>
      <ul>
        <li>
          <strong>If you are not used to caffeine:</strong> A sudden large dose
          can briefly increase urination compared with habitual drinkers.
        </li>
        <li>
          <strong>Pregnancy or caffeine sensitivity:</strong> Most clinical
          bodies advise keeping caffeine under 200 mg/day during pregnancy; see
          our{' '}
          <Link href="/guides/water-intake-pregnancy">
            pregnancy hydration guidelines
          </Link>
          .
        </li>
        <li>
          <strong>Heavy exercise or heat:</strong> Plain water and, on long
          sweaty sessions, electrolytes are easier on the stomach than multiple
          coffees. Check your losses with the{' '}
          <Link href="/sweat-rate-calculator">sweat rate calculator</Link>.
        </li>
      </ul>
      <p>
        Want to see how your total daily fluids add up? Estimate your target on
        the <Link href="/#calculator">water intake calculator</Link> or check
        your hydration visually with the{' '}
        <Link href="/urine-color-chart">urine color chart</Link>.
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
          Killer SC, Blannin AK, Jeukendrup AE. No Evidence of Dehydration with
          Moderate Daily Coffee Intake: A Counterbalanced Cross-Over Study in a
          Free-Living Population. <em>PLOS ONE</em> (2014).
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
        Last reviewed 27 December 2026. Informational only, not medical
        advice—consult a clinician if you have kidney, heart, or
        fluid-restriction conditions.
      </p>
    </GuideReading>
  )
}
