import type { Metadata } from 'next'
import Link from 'next/link'

import { siteConfig } from '@/config/site'
import { absoluteUrl } from '@/lib/utils'
import { RelatedLinks } from '@/components/Directory'
import BreadcrumbJsonLd from '@/components/StructuredData/BreadcrumbJsonLd'
import FaqJsonLd from '@/components/StructuredData/FaqJsonLd'
import WebAppJsonLd from '@/components/StructuredData/WebAppJsonLd'
import { SweatRateCalculator } from '@/components/tools/SweatRateCalculator'
import { WaterToolLayout } from '@/components/tools/WaterToolLayout'

const PATH = '/sweat-rate-calculator'
const title = 'Sweat Rate & Fluid Replacement Calculator | Water a Day'
const description =
  'Calculate your exercise sweat rate in L/hr and oz/hr, body weight loss percentage, and ACSM-based fluid and electrolyte replacement targets.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl(PATH) },
  openGraph: {
    title,
    description,
    url: absoluteUrl(PATH),
    type: 'website',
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
    question: 'What is a normal sweat rate during exercise?',
    answer:
      'Most adults sweat between 0.5 and 1.5 liters per hour (17 to 50 fl oz/hr) during moderate-to-vigorous exercise, though heavy sweaters in hot, humid conditions can exceed 2.0 L/hr.',
  },
  {
    question: 'How do you calculate sweat rate accurately?',
    answer:
      'Weigh yourself nude or in minimal dry clothing before exercise, track the exact volume of fluid you drink during the session, towel off sweat, and weigh yourself again immediately afterward. Sweat rate equals (weight loss + fluid consumed − urine loss) divided by exercise hours.',
  },
  {
    question: 'How much fluid should I drink to recover after a workout?',
    answer:
      'The American College of Sports Medicine (ACSM) recommends drinking roughly 1.25 to 1.5 liters of fluid for every kilogram (about 20 to 24 fl oz per pound) of body weight lost during exercise, paired with sodium from food or an electrolyte drink when rapid recovery is needed.',
  },
  {
    question: 'Can you drink too much water during a marathon or long workout?',
    answer:
      'Yes. Drinking more fluid than you lose in sweat—especially plain water over multi-hour endurance events—can dilute blood sodium and cause exercise-associated hyponatremia. Never finish an event heavier than you started.',
  },
] as const

export default function SweatRateCalculatorPage() {
  return (
    <>
      <WebAppJsonLd
        name="Sweat Rate & Fluid Replacement Calculator"
        path={PATH}
        description={description}
      />
      <BreadcrumbJsonLd
        itemListElements={[
          { position: 1, name: 'Home', item: absoluteUrl('/') },
          { position: 2, name: 'Tools', item: absoluteUrl('/') },
          {
            position: 3,
            name: 'Sweat rate calculator',
            item: absoluteUrl(PATH),
          },
        ]}
      />
      <FaqJsonLd faqs={faqs} />

      <WaterToolLayout
        breadcrumb="Sweat rate calculator"
        title="Sweat rate & fluid replacement calculator"
        intro="Measure how much fluid you actually lose per hour of training using the American College of Sports Medicine (ACSM) weigh-in method."
        tool={<SweatRateCalculator />}
        related={
          <RelatedLinks
            hrefs={[
              '/guides/electrolyte-water-every-day',
              '/urine-color-chart',
              '/guides/drinking-too-much-water',
            ]}
          />
        }
      >
        <h2>Why measure your personal sweat rate?</h2>
        <p>
          Sweat rates vary four-fold from one athlete to another depending on
          body size, fitness, clothing, heat, and humidity. A fixed &quot;drink
          X ounces per hour&quot; rule can leave a heavy sweater dehydrated
          while pushing a lighter sweater toward overhydration.
        </p>

        <h2>ACSM fluid &amp; sodium replacement principles</h2>
        <ul>
          <li>
            <strong>Prevent &gt;2% body-weight loss:</strong> The American
            College of Sports Medicine notes that losing more than 2% of body
            weight through sweat can impair aerobic performance and raise
            cardiovascular strain, especially in warm weather.
          </li>
          <li>
            <strong>Avoid weight gain during exercise:</strong> Never drink
            faster than your sweat rate. Finishing heavier than your starting
            weight is a major risk factor for exercise-associated hyponatremia.
          </li>
          <li>
            <strong>Add sodium on long or salty sessions:</strong> For workouts
            lasting longer than 60–90 minutes or in hot conditions, sodium helps
            retain fluid and maintain thirst drive. Learn more in our guide on{' '}
            <Link href="/guides/electrolyte-water-every-day">
              electrolyte water and daily sodium limits
            </Link>
            .
          </li>
        </ul>
        <p>
          For non-exercise daily baselines, use the{' '}
          <Link href="/#calculator">daily water intake calculator</Link> or
          check your hydration status with the{' '}
          <Link href="/urine-color-chart">urine color chart</Link>.
        </p>

        <h2>Frequently asked questions</h2>
        {faqs.map((faq) => (
          <div key={faq.question}>
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </div>
        ))}

        <h2>Sources</h2>
        <ul>
          <li>
            Sawka MN, Burke LM, Eichner ER, Maughan RJ, Montain SJ, Stachenfeld
            NS. American College of Sports Medicine Position Stand: Exercise and
            Fluid Replacement.{' '}
            <em>Medicine &amp; Science in Sports &amp; Exercise</em> (2007).
          </li>
        </ul>
        <p>
          Informational only, not medical advice. Consult a sports physician or
          clinician if you experience cramping, dizziness, confusion, or have
          kidney, heart, or fluid-restriction conditions.
        </p>
      </WaterToolLayout>
    </>
  )
}
