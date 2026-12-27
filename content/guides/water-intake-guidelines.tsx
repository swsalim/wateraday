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

const title = 'Daily Water Intake Guidelines (NASEM & Mayo) | Water a Day'
const description =
  'How much water health bodies suggest each day, from the National Academies to Mayo Clinic, in litres, cups and ounces, and why your number may differ.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl('/guides/water-intake-guidelines') },
  openGraph: {
    title,
    description,
    url: absoluteUrl('/guides/water-intake-guidelines'),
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

const faqs = [
  {
    question:
      'What are the National Academies daily water guidelines for adults?',
    answer:
      'The National Academies set adequate total water intake at 3.7 L per day (about 15.5 cups) for adult men and 2.7 L per day (about 11.5 cups) for adult women, including roughly 20% from water in food.',
  },
  {
    question:
      'Does the 8 glasses of water a day rule come from a medical guideline?',
    answer:
      'No. Eight 8-ounce glasses (about 1.9 L) is a simple memory aid, not a formal guideline. Most healthy people meet their needs by drinking when thirsty and checking that urine stays pale yellow, adjusting upward for heat or exercise.',
  },
  {
    question: 'Do food and other beverages count toward daily water intake?',
    answer:
      'Yes. About 20% of daily total water comes from foods such as fruit, vegetables, and soups, and beverages including milk, herbal tea, and moderate coffee contribute to fluid intake.',
  },
] as const

export default function GuideBody() {
  return (
    <GuideReading>
      <FaqJsonLd faqs={faqs} />

      <p>
        If you want a number that uses your weight, height, age and activity,
        use the <Link href="/#calculator">water intake calculator</Link>. This
        page is the reference those results sit next to. It is general
        information, not medical advice.
      </p>

      <h2 id="national-academies-adequate-intake">
        National Academies adequate intake
      </h2>
      <p>
        The{' '}
        <a href={NATIONAL_ACADEMIES_WATER_URL} {...linkProps}>
          National Academies
        </a>{' '}
        set an adequate intake for total water, not a recommended dietary
        allowance. Adequate intake is the median amount consumed by people who
        appeared healthy in survey data. It is meant to cover the group. It is
        not a target you have failed if you miss it.
      </p>
      <p>
        For adults 19 and older, that adequate intake is 3.7 litres a day for
        men and 2.7 litres a day for women. Total water means drinking water,
        other beverages and the water in food.
      </p>

      <h2 id="what-mayo-clinic-says">What Mayo Clinic says</h2>
      <p>
        <a href={MAYO_WATER_URL} {...linkProps}>
          Mayo Clinic
        </a>{' '}
        (page updated 21 January 2026) says some studies suggest the average
        healthy adult gets enough water with about 11.5 cups (2.7 litres) to
        15.5 cups (3.7 litres) of total fluid a day, from all sources including
        drinking water. It also says the eight-glasses line is easy to remember,
        and that some people need less and some need more.
      </p>
      <p>
        Mayo Clinic did not build the calculator on this site and does not
        endorse it. The phrase people search for, &quot;Mayo Clinic water intake
        calculator&quot;, is a calculator question. The tool lives on the{' '}
        <Link href="/#calculator">homepage</Link>. This page only reports what
        Mayo Clinic wrote.
      </p>

      <h2 id="why-total-water-is-not-the-same-as-drinking-water">
        Why total water is not the same as drinking water
      </h2>
      <p>
        Mayo Clinic says food provides about 20% of the water you need each day.
        The National Academies table splits the adult adequate intake the same
        way: for men, about 0.7 litres from food and 3.0 litres from beverages;
        for women, about 0.5 litres from food and 2.2 litres from beverages.
        Tea, coffee and milk count toward the beverage share. A 3.7 litre figure
        is not an instruction to drink 3.7 litres of plain water.
      </p>

      <h2 id="guidelines-in-litres-cups-and-ounces">
        Guidelines in litres, cups and ounces
      </h2>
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
        Cup and ounce figures follow Mayo Clinic&apos;s rounding of the same
        litre values. Children, pregnancy and breastfeeding use different
        adequate intakes. See{' '}
        <Link href="/guides/water-intake-for-kids">water for children</Link> and{' '}
        <Link href="/guides/water-intake-pregnancy">
          pregnancy and breastfeeding
        </Link>
        .
      </p>

      <h2 id="use-the-calculator-for-a-personal-estimate">
        Use the calculator for a personal estimate
      </h2>
      <p>
        Guidelines describe a group. Your day depends on size, sex, age and how
        much you move. The{' '}
        <Link href="/#calculator">water intake calculator</Link> turns those
        inputs into one estimate, using this site&apos;s own
        millilitre-per-calorie rule of thumb. That rule is explained on the{' '}
        <Link href="/about">about page</Link>. It is not the National Academies
        method. For a weight-only shortcut, and why it misleads, read{' '}
        <Link href="/water-intake-by-weight">water intake by weight</Link>.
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
            National Academies, Dietary Reference Intakes for Water, Potassium,
            Sodium, Chloride, and Sulfate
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
    </GuideReading>
  )
}
