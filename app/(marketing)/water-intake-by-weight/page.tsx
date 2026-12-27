import type { Metadata } from 'next'
import Link from 'next/link'

import { siteConfig } from '@/config/site'
import { ogApiPath } from '@/lib/og/path'
import { absoluteUrl } from '@/lib/utils'
import { RelatedLinks } from '@/components/Directory'
import { NATIONAL_ACADEMIES_WATER_URL } from '@/components/home/HomeSourcesFaq'
import ArticleJsonLd from '@/components/StructuredData/ArticleJsonLd'
import BreadcrumbJsonLd from '@/components/StructuredData/BreadcrumbJsonLd'
import FaqJsonLd from '@/components/StructuredData/FaqJsonLd'
import WebAppJsonLd from '@/components/StructuredData/WebAppJsonLd'
import { WaterByWeightCalculator } from '@/components/tools/WaterByWeightCalculator'
import { WaterToolLayout } from '@/components/tools/WaterToolLayout'

const linkProps = { target: '_blank', rel: 'noopener noreferrer' } as const

const title = 'Water Intake by Weight Calculator & Chart | Water a Day'
const description =
  'How many ounces, cups and liters of water to drink a day, with a table by body weight in kg and lb, and the common rules of thumb explained with their limits.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl('/water-intake-by-weight') },
  openGraph: {
    title,
    description,
    url: absoluteUrl('/water-intake-by-weight'),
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
    question:
      'How accurate is drinking half your body weight in ounces of water?',
    answer:
      'Drinking half your body weight in pounds as fluid ounces (for example, 80 fl oz at 160 lb) is a widely used starting estimate for healthy adults, not a formal medical guideline. Actual needs rise with heat, exercise, and altitude, and roughly 20% of daily water comes from food.',
  },
  {
    question: 'How many ounces of water should a 150 lb person drink a day?',
    answer:
      'Using the half-body-weight rule, a 150 lb adult starts around 75 US fluid ounces (about 2.2 liters or 9.4 cups) per day, adding roughly 12 to 24 oz on days with moderate to vigorous exercise.',
  },
  {
    question: 'How do I calculate water intake in milliliters per kilogram?',
    answer:
      'Half your weight in pounds as fluid ounces equals roughly 32.5 mL per kilogram of body weight. For a 70 kg adult, that works out to about 2.3 L per day before adjusting for exercise or hot weather.',
  },
  {
    question:
      'Should people with kidney or heart disease follow a weight-based water chart?',
    answer:
      "No. People with kidney disease, heart failure, liver cirrhosis, or anyone placed on a fluid restriction should follow their clinician's specific fluid target rather than a weight-based chart.",
  },
] as const

export default function WaterIntakeByWeightPage() {
  return (
    <>
      <ArticleJsonLd
        title={title}
        description={description}
        cover={absoluteUrl(
          ogApiPath('Water intake by weight calculator and chart', 'Calculator')
        )}
        publishedAt="2026-12-18"
        reviewedBy="Yuyu"
      />
      <BreadcrumbJsonLd
        itemListElements={[
          { position: 1, name: 'Home', item: absoluteUrl('/') },
          { position: 2, name: 'Guides', item: absoluteUrl('/') },
          {
            position: 3,
            name: 'Ounces, cups and weight',
            item: absoluteUrl('/water-intake-by-weight'),
          },
        ]}
      />
      <FaqJsonLd faqs={faqs} />
      <WebAppJsonLd
        name="Water Intake by Weight Calculator"
        path="/water-intake-by-weight"
        description={description}
      />
      <WaterToolLayout
        breadcrumb="Ounces a day"
        title="How many ounces of water a day should you drink?"
        intro="Health guidelines answer in total water, not in a glass count that fits every body. Weight comes after that."
        tool={<WaterByWeightCalculator />}
        related={
          <RelatedLinks
            hrefs={[
              '/water-bottle-calculator',
              '/sweat-rate-calculator',
              '/guides/water-intake-guidelines',
            ]}
          />
        }
      >
        <p>
          A personal estimate that also uses height, age, sex and activity is on
          the <Link href="/#calculator">water intake calculator</Link>. The
          table further down is a different thing: a common rule of thumb,
          labelled as one.
        </p>

        <h2>How many ounces of water a day</h2>
        <p>
          For adults, the{' '}
          <a href={NATIONAL_ACADEMIES_WATER_URL} {...linkProps}>
            National Academies
          </a>{' '}
          adequate intake for total water is about 125 US fluid ounces a day for
          men and about 91 US fluid ounces a day for women. Mayo Clinic states
          the same span as about 15.5 cups (3.7 litres) and 11.5 cups (2.7
          litres), from all sources. That is not 125 ounces of plain water on
          top of meals. Food and other drinks are already inside the total.
        </p>

        <h2>How many cups of water a day</h2>
        <p>
          The same adequate intakes are about 15.5 US cups a day for men and
          about 11.5 US cups a day for women. A US customary cup is about 237
          millilitres, so those cups are a way of reading the litre figures, not
          a second target. Eight cups is a memory aid. It is below the
          men&apos;s adequate intake and close to the lower end of what many
          women already get once food is counted. It is not a personal
          prescription.
        </p>

        <h2>How many liters of water a day</h2>
        <p>
          In litres the adequate intakes are 3.7 L a day for men and 2.7 L a day
          for women, total water. The split between food and drinks, and the
          figures for children and pregnancy, are on the{' '}
          <Link href="/guides/water-intake-guidelines">guidelines page</Link>. If a
          bottle label is in millilitres,{' '}
          <Link href="/volume/liter/milliliter">liters to milliliters</Link>{' '}
          keeps the arithmetic honest.
        </p>

        <h2>Water intake by weight table (kg and lb)</h2>
        <p>
          The rule people repeat is &quot;drink half your body weight in
          ounces.&quot; A 154 lb person would aim for 77 US fluid ounces, about
          2.3 litres. The table applies that rule and nothing else. There is no
          single health-body source for it. The{' '}
          <a
            href={NATIONAL_ACADEMIES_WATER_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            National Academies
          </a>{' '}
          do not publish a millilitre-per-kilogram target.
        </p>
        <div
          role="region"
          aria-label="Water intake by weight"
          tabIndex={0}
          className="overflow-x-auto"
        >
          <table className="min-w-max">
            <caption>
              Half body weight in US fluid ounces. A common rule, not an
              adequate intake.
            </caption>
            <thead>
              <tr>
                <th>Body weight</th>
                <th>Half, in US fl oz</th>
                <th>About</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>50 kg (110 lb)</td>
                <td>55</td>
                <td>1.6 L, about 7 cups</td>
              </tr>
              <tr>
                <td>60 kg (132 lb)</td>
                <td>66</td>
                <td>2.0 L, about 8 cups</td>
              </tr>
              <tr>
                <td>70 kg (154 lb)</td>
                <td>77</td>
                <td>2.3 L, about 9.5 cups</td>
              </tr>
              <tr>
                <td>80 kg (176 lb)</td>
                <td>88</td>
                <td>2.6 L, about 11 cups</td>
              </tr>
              <tr>
                <td>90 kg (198 lb)</td>
                <td>99</td>
                <td>2.9 L, about 12 cups</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Cups here are 8 US fl oz (about 237 mL), not the 240 mL legal cup
          used in the <Link href="/volume-converter">volume converter</Link>.
          Ounces are US fluid
          ounces of 29.57 ml, not imperial ounces and not ounces of body weight.
          Convert a figure you already have with the{' '}
          <Link href="/volume/liter/us-fluid-ounce">
            liters to US fluid ounces
          </Link>{' '}
          tool.
        </p>

        <h2>
          The &quot;half your body weight in ounces&quot; rule: where it comes
          from and its limits
        </h2>
        <p>
          The line shows up in gym advice and on other calculators. It is not in
          the National Academies adequate-intake table, and Mayo Clinic does not
          state it. Treat it as a memory aid with three limits.
        </p>
        <ul>
          <li>
            It ignores the water already in food, which is part of total water
            in the guidelines.
          </li>
          <li>
            It ignores sex, age, height and sweat. Two people at 70 kg can have
            very different days.
          </li>
          <li>
            It has no upper caution. More weight always means more ounces, even
            when that climbs past what a person with heart or kidney disease
            should drink. There is a separate question of{' '}
            <Link href="/guides/drinking-too-much-water">
              how much water is too much in a day
            </Link>
            .
          </li>
        </ul>

        <h2>Why weight is only one factor</h2>
        <p>
          The adult adequate intakes are 3.7 litres for men and 2.7 litres for
          women, total water, regardless of whether someone weighs 60 kg or 90
          kg. Heat, training and illness move the need further. Those group
          figures are on the{' '}
          <Link href="/guides/water-intake-guidelines">guidelines page</Link>. They are
          not a weight chart. If you take creatine, see{' '}
          <Link href="/guides/water-intake-with-creatine">
            how much water to drink with creatine
          </Link>
          .
        </p>

        <h2>Calculate your own estimate</h2>
        <p>
          The <Link href="/#calculator">water intake calculator</Link> starts
          from the Mifflin–St Jeor equation and an activity factor, then reads
          the result as millilitres. Weight is in that equation. So are height,
          age and sex. The method is this site&apos;s rule of thumb, described
          on the <Link href="/about">about page</Link>. Do not use it for
          children. See{' '}
          <Link href="/guides/water-intake-for-kids">water intake for kids</Link>{' '}
          instead.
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
            <a
              href={NATIONAL_ACADEMIES_WATER_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              National Academies, Dietary Reference Intakes for Water
            </a>
            . Adult adequate intakes of 3.7 L and 2.7 L total water. No
            per-kilogram rule.
          </li>
          <li>
            The half-body-weight table on this page is arithmetic on a common
            saying (body weight in pounds ÷ 2 = US fluid ounces). It is not a
            cited adequate intake.
          </li>
        </ul>
        <p>Last reviewed 17 December 2026. Not medical advice.</p>
      </WaterToolLayout>
    </>
  )
}
