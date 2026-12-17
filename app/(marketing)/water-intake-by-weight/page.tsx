import type { Metadata } from 'next'
import Link from 'next/link'
import { Scales } from '@phosphor-icons/react/ssr'

import { siteConfig } from '@/config/site'
import { absoluteUrl } from '@/lib/utils'
import { NATIONAL_ACADEMIES_WATER_URL } from '@/components/home/HomeSourcesFaq'
import { PageHeader } from '@/components/PageHeader'
import { Prose } from '@/components/Prose'
import { Wrapper } from '@/components/Wrapper'

const title =
  'Water Intake by Weight: How Much to Drink in Litres, Ounces and Cups | Water a Day'
const description =
  'See how much water people of different body weights typically aim for, in kg and lb, with the common rules of thumb explained and their limits.'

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

export default function WaterIntakeByWeightPage() {
  return (
    <>
      <div className="mx-auto max-w-3xl px-6 py-12 md:px-8 md:py-16">
        <p className="mb-3 text-sm text-ink-3">
          <Link href="/" className="underline underline-offset-4">
            Home
          </Link>
          <span aria-hidden> › </span>
          Guides
          <span aria-hidden> › </span>
          By weight
        </p>
        <PageHeader
          icon={Scales}
          title="Water intake by weight"
          intro="Weight is the input people remember. It is one input, not the whole answer."
          className="text-left"
        />
      </div>
      <Wrapper className="pt-0">
        <Prose className="mx-auto max-w-[65ch]">
          <p>
            A personal estimate that also uses height, age, sex and activity
            is on the{' '}
            <Link href="/#calculator">water intake calculator</Link>. The
            table below is a different thing: a common rule of thumb, labelled
            as one.
          </p>

          <h2>Water intake by weight table (kg and lb)</h2>
          <p>
            The rule people repeat is &quot;drink half your body weight in
            ounces.&quot; A 154 lb person would aim for 77 US fluid ounces,
            about 2.3 litres. The table applies that rule and nothing else.
            There is no single health-body source for it. The{' '}
            <a
              href={NATIONAL_ACADEMIES_WATER_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              National Academies
            </a>{' '}
            do not publish a millilitre-per-kilogram target.
          </p>
          <table>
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
          <p>
            Cups here are US legal cups of about 237 ml. Ounces are US fluid
            ounces of 29.57 ml, not imperial ounces and not ounces of body
            weight. Convert a figure you already have with the{' '}
            <Link href="/volume/liter/us-fluid-ounce">
              liters to US fluid ounces
            </Link>{' '}
            tool.
          </p>

          <h2>
            The &quot;half your body weight in ounces&quot; rule: where it
            comes from and its limits
          </h2>
          <p>
            The line shows up in gym advice and on other calculators. It is
            not in the National Academies adequate-intake table, and Mayo
            Clinic does not state it. Treat it as a memory aid with three
            limits.
          </p>
          <ul>
            <li>
              It ignores the water already in food, which is part of total
              water in the guidelines.
            </li>
            <li>
              It ignores sex, age, height and sweat. Two people at 70 kg can
              have very different days.
            </li>
            <li>
              It has no upper caution. More weight always means more ounces,
              even when that climbs past what a person with heart or kidney
              disease should drink.
            </li>
          </ul>

          <h2>Why weight is only one factor</h2>
          <p>
            The adult adequate intakes are 3.7 litres for men and 2.7 litres
            for women, total water, regardless of whether someone weighs 60 kg
            or 90 kg. Heat, training and illness move the need further. Those
            group figures are on the{' '}
            <Link href="/water-intake-guidelines">guidelines page</Link>. They
            are not a weight chart.
          </p>

          <h2>Calculate your own estimate</h2>
          <p>
            The{' '}
            <Link href="/#calculator">water intake calculator</Link> starts
            from the Mifflin–St Jeor equation and an activity factor, then
            reads the result as millilitres. Weight is in that equation. So
            are height, age and sex. The method is this site&apos;s rule of
            thumb, described on the <Link href="/about">about page</Link>. Do
            not use it for children. See{' '}
            <Link href="/water-intake-for-kids">water intake for kids</Link>{' '}
            instead.
          </p>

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
              The half-body-weight table on this page is arithmetic on a
              common saying (body weight in pounds ÷ 2 = US fluid ounces). It
              is not a cited adequate intake.
            </li>
          </ul>
          <p>Last reviewed 17 December 2026. Not medical advice.</p>
        </Prose>
      </Wrapper>
    </>
  )
}
