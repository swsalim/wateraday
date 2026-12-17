import type { Metadata } from 'next'
import Link from 'next/link'
import { BookOpen } from '@phosphor-icons/react/ssr'

import { siteConfig } from '@/config/site'
import { absoluteUrl } from '@/lib/utils'
import {
  MAYO_WATER_URL,
  NATIONAL_ACADEMIES_WATER_URL,
} from '@/components/home/HomeSourcesFaq'
import { PageHeader } from '@/components/PageHeader'
import { Prose } from '@/components/Prose'
import { Wrapper } from '@/components/Wrapper'

const title =
  'Recommended Daily Water Intake: What Health Guidelines Say | Water a Day'
const description =
  'How much water health bodies suggest each day, from the National Academies to Mayo Clinic, in litres, cups and ounces, and why your number may differ.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl('/water-intake-guidelines') },
  openGraph: {
    title,
    description,
    url: absoluteUrl('/water-intake-guidelines'),
    type: 'article',
  },
  twitter: {
    title,
    description,
    card: 'summary_large_image',
    creator: siteConfig.creator,
  },
}

const linkProps = { target: '_blank', rel: 'noopener noreferrer' } as const

export default function WaterIntakeGuidelinesPage() {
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
          Health guidelines
        </p>
        <PageHeader
          icon={BookOpen}
          title="Recommended daily water intake: what the guidelines say"
          intro="Two public sources, two ways of saying the same adult range, and a clear line between total water and the glass in your hand."
          className="text-left"
        />
      </div>
      <Wrapper className="pt-0">
        <Prose className="mx-auto max-w-[65ch]">
          <p>
            If you want a number that uses your weight, height, age and
            activity, use the{' '}
            <Link href="/#calculator">water intake calculator</Link>. This page
            is the reference those results sit next to. It is general
            information, not medical advice.
          </p>

          <h2>National Academies adequate intake</h2>
          <p>
            The{' '}
            <a href={NATIONAL_ACADEMIES_WATER_URL} {...linkProps}>
              National Academies
            </a>{' '}
            set an adequate intake for total water, not a recommended dietary
            allowance. Adequate intake is the median amount consumed by people
            who appeared healthy in survey data. It is meant to cover the
            group. It is not a target you have failed if you miss it.
          </p>
          <p>
            For adults 19 and older, that adequate intake is 3.7 litres a day
            for men and 2.7 litres a day for women. Total water means drinking
            water, other beverages and the water in food.
          </p>

          <h2>What Mayo Clinic says</h2>
          <p>
            <a href={MAYO_WATER_URL} {...linkProps}>
              Mayo Clinic
            </a>{' '}
            (page updated 21 January 2026) says some studies suggest the
            average healthy adult gets enough water with about 11.5 cups (2.7
            litres) to 15.5 cups (3.7 litres) of total fluid a day, from all
            sources including drinking water. It also says the eight-glasses
            line is easy to remember, and that some people need less and some
            need more.
          </p>
          <p>
            Mayo Clinic did not build the calculator on this site and does not
            endorse it. The phrase people search for, &quot;Mayo Clinic water
            intake calculator&quot;, is a calculator question. The tool lives
            on the{' '}
            <Link href="/#calculator">homepage</Link>. This page only reports
            what Mayo Clinic wrote.
          </p>

          <h2>Why total water is not the same as drinking water</h2>
          <p>
            Mayo Clinic says food provides about 20% of the water you need
            each day. The National Academies table splits the adult adequate
            intake the same way: for men, about 0.7 litres from food and 3.0
            litres from beverages; for women, about 0.5 litres from food and
            2.2 litres from beverages. Tea, coffee and milk count toward the
            beverage share. A 3.7 litre figure is not an instruction to drink
            3.7 litres of plain water.
          </p>

          <h2>Guidelines in litres, cups and ounces</h2>
          <table>
            <caption>Adult adequate intake for total water</caption>
            <thead>
              <tr>
                <th>Group</th>
                <th>Litres</th>
                <th>US cups</th>
                <th>US fl oz</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Men, 19 and older</td>
                <td>3.7</td>
                <td>about 15.5</td>
                <td>about 125</td>
              </tr>
              <tr>
                <td>Women, 19 and older</td>
                <td>2.7</td>
                <td>about 11.5</td>
                <td>about 91</td>
              </tr>
            </tbody>
          </table>
          <p>
            Cup and ounce figures follow Mayo Clinic&apos;s rounding of the
            same litre values. Children, pregnancy and breastfeeding use
            different adequate intakes. See{' '}
            <Link href="/water-intake-for-kids">water for children</Link> and{' '}
            <Link href="/water-intake-pregnancy">
              pregnancy and breastfeeding
            </Link>
            .
          </p>

          <h2>Use the calculator for a personal estimate</h2>
          <p>
            Guidelines describe a group. Your day depends on size, sex, age
            and how much you move. The{' '}
            <Link href="/#calculator">water intake calculator</Link> turns
            those inputs into one estimate, using this site&apos;s own
            millilitre-per-calorie rule of thumb. That rule is explained on
            the <Link href="/about">about page</Link>. It is not the National
            Academies method. For a weight-only shortcut, and why it
            misleads, read{' '}
            <Link href="/water-intake-by-weight">water intake by weight</Link>.
          </p>

          <h2>Sources</h2>
          <ul>
            <li>
              <a href={NATIONAL_ACADEMIES_WATER_URL} {...linkProps}>
                National Academies, Dietary Reference Intakes for Water,
                Potassium, Sodium, Chloride, and Sulfate
              </a>
              . Adequate intakes: 3.7 L/day men, 2.7 L/day women, total water.
            </li>
            <li>
              <a href={MAYO_WATER_URL} {...linkProps}>
                Mayo Clinic, Water: How much should you drink every day?
              </a>{' '}
              Updated 21 January 2026. 11.5 to 15.5 cups, food at about 20% of
              water, and the limits of the eight-glass line.
            </li>
          </ul>
          <p>
            Last reviewed 17 December 2026. Not medical advice. Talk with a
            clinician if you must limit fluids.
          </p>
        </Prose>
      </Wrapper>
    </>
  )
}
