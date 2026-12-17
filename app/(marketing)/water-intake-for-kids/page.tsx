import type { Metadata } from 'next'
import Link from 'next/link'
import { Baby } from '@phosphor-icons/react/ssr'

import { siteConfig } from '@/config/site'
import { absoluteUrl } from '@/lib/utils'
import {
  MAYO_WATER_URL,
  NATIONAL_ACADEMIES_WATER_URL,
} from '@/components/home/HomeSourcesFaq'
import { PageHeader } from '@/components/PageHeader'
import { Prose } from '@/components/Prose'
import { Wrapper } from '@/components/Wrapper'

const title = 'How Much Water Should a Child Drink a Day? By Age | Water a Day'
const description =
  'Daily water needs for children and teens by age, in litres, cups and ounces, based on National Academies adequate intakes, plus signs a child needs more.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl('/water-intake-for-kids') },
  openGraph: {
    title,
    description,
    url: absoluteUrl('/water-intake-for-kids'),
    type: 'article',
  },
  twitter: {
    title,
    description,
    card: 'summary_large_image',
    creator: siteConfig.creator,
  },
}

export default function WaterIntakeForKidsPage() {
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
          Children
        </p>
        <PageHeader
          icon={Baby}
          title="How much water should a child drink a day?"
          intro="Adequate intakes by age, from the National Academies. The adult calculator on this site starts at 18 and does not apply here."
          className="text-left"
        />
      </div>
      <Wrapper className="pt-0">
        <Prose className="mx-auto max-w-[65ch]">
          <p>
            There is no kids mode on the{' '}
            <Link href="/#calculator">water intake calculator</Link>. Do not
            type a child&apos;s weight into it. The figures below are group
            adequate intakes for total water. They are not a prescription for
            your child. Ask a paediatrician if you are unsure, especially for
            infants.
          </p>

          <h2>Water intake for kids by age</h2>
          <p>
            The{' '}
            <a
              href={NATIONAL_ACADEMIES_WATER_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              National Academies
            </a>{' '}
            adequate intake is total water: drinking water, other drinks and
            water in food. The beverage column is the part that comes from
            drinks. The rest is food.
          </p>
          <table>
            <caption>
              Adequate intake for total water, children and teens
            </caption>
            <thead>
              <tr>
                <th>Age</th>
                <th>From drinks</th>
                <th>Total water</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1–3 years</td>
                <td>0.9 L</td>
                <td>1.3 L (about 44 fl oz)</td>
              </tr>
              <tr>
                <td>4–8 years</td>
                <td>1.2 L</td>
                <td>1.7 L (about 57 fl oz)</td>
              </tr>
              <tr>
                <td>9–13 years, boys</td>
                <td>1.8 L</td>
                <td>2.4 L (about 81 fl oz)</td>
              </tr>
              <tr>
                <td>9–13 years, girls</td>
                <td>1.6 L</td>
                <td>2.1 L (about 71 fl oz)</td>
              </tr>
              <tr>
                <td>14–18 years, boys</td>
                <td>2.6 L</td>
                <td>3.3 L (about 112 fl oz)</td>
              </tr>
              <tr>
                <td>14–18 years, girls</td>
                <td>1.8 L</td>
                <td>2.3 L (about 78 fl oz)</td>
              </tr>
            </tbody>
          </table>
          <p>
            A 5-year-old falls in the 4–8 row: 1.7 litres total, of which
            about 1.2 litres is expected from drinks. That is about 5 US cups
            of beverages, not 1.7 litres of plain water on top of meals. A
            toddler (1–3 years) is the 1.3 litre row.
          </p>

          <h2>How much of that comes from drinks vs food</h2>
          <p>
            For 1–3 years, about 0.4 litres of the 1.3 litres is water in
            food. For 4–8 years, about 0.5 litres of the 1.7 litres is food.
            Milk, soup and fruit count. Pushing a child to finish the total
            as plain water double-counts the food.
          </p>

          <h2>Signs of dehydration in children</h2>
          <p>
            <a
              href={MAYO_WATER_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Mayo Clinic
            </a>{' '}
            describes thirst, dark urine, headache, dizziness and, in more
            serious cases, confusion as signs fluid intake may be low. That
            page is written for adults. A child may not say any of those
            things. If a child seems unwell, is not passing urine, or cannot
            keep fluids down, call a doctor instead of estimating a number.
            The adult write-up of those signs is on the{' '}
            <Link href="/dehydration">dehydration page</Link>.
          </p>

          <h2>Tips to help children drink enough</h2>
          <ul>
            <li>Offer water with meals and between them. Thirst is a late cue.</li>
            <li>
              Count milk and water-rich food toward the total, then see what
              is left for the cup.
            </li>
            <li>
              Send a bottle to school or sport. Sweat raises the need above
              the table, which assumes ordinary conditions.
            </li>
            <li>
              Skip using the adult{' '}
              <Link href="/water-intake-by-weight">half-your-weight rule</Link>{' '}
              for a child. It was never an adequate intake, and it was not
              written for growing bodies.
            </li>
          </ul>

          <h2>When to call a doctor</h2>
          <p>
            Call a doctor the same day if a child cannot keep fluids down or
            is not passing urine. For an infant, call sooner. This page cannot
            tell you that a child is fine.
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
              . Adequate intakes and the food-versus-beverage split in the
              table above, from median intakes in NHANES III.
            </li>
            <li>
              <a
                href={MAYO_WATER_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Mayo Clinic, Water: How much should you drink every day?
              </a>{' '}
              Updated 21 January 2026. Signs that fluid intake may be low.
            </li>
          </ul>
          <p>
            Last reviewed 17 December 2026. Not medical advice. Talk with your
            child&apos;s doctor before you change what they drink.
          </p>
        </Prose>
      </Wrapper>
    </>
  )
}
