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

const title = 'Water Intake During Pregnancy and Breastfeeding | Water a Day'
const description =
  'How much water health guidelines suggest during pregnancy and breastfeeding, in litres, cups and ounces, and when to talk to your doctor or midwife.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl('/guides/water-intake-pregnancy') },
  openGraph: {
    title,
    description,
    url: absoluteUrl('/guides/water-intake-pregnancy'),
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
    question: 'How much water should you drink while pregnant?',
    answer:
      'The National Academies set adequate total water intake during pregnancy at 3.0 L per day (about 12.5 US cups), including roughly 2.3 L (about 10 cups or 78 fl oz) from beverages and the rest from water-rich foods.',
  },
  {
    question: 'How much water do you need while breastfeeding?',
    answer:
      'During lactation, the National Academies adequate intake rises to 3.8 L of total water per day (about 16 US cups), with roughly 3.1 L (about 13 cups or 105 fl oz) coming from drinks.',
  },
  {
    question: 'Can urine color help check hydration during pregnancy?',
    answer:
      'Pale straw-yellow urine generally indicates adequate hydration, though prenatal vitamins (especially B vitamins) can turn urine bright yellow. Talk to your doctor or midwife if urine is persistently dark or if you have swelling, high blood pressure, or severe nausea.',
  },
] as const

export default function GuideBody() {
  return (
    <GuideReading>
      <FaqJsonLd faqs={faqs} />

      <p>
        Do not add a pregnancy setting to the{' '}
        <Link href="/#calculator">water intake calculator</Link> and trust the
        result. The calculator is an adult rule of thumb. It does not know
        trimester, swelling, nausea or milk supply. Use the figures below as the
        published adequate intakes, then ask your doctor or midwife what applies
        to you.
      </p>

      <h2 id="during-pregnancy">During pregnancy</h2>
      <p>
        The{' '}
        <a
          href={NATIONAL_ACADEMIES_WATER_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          National Academies
        </a>{' '}
        adequate intake for total water in pregnancy, ages 14 to 50, is 3.0
        litres a day. About 0.7 litres of that is expected from food and about
        2.3 litres from beverages. That is higher than the 2.7 litre adequate
        intake for women who are not pregnant, and lower than the 3.7 litre
        figure for men.
      </p>
      <p>
        <a href={MAYO_WATER_URL} target="_blank" rel="noopener noreferrer">
          Mayo Clinic
        </a>{' '}
        says that if you are pregnant you may need more fluids to stay hydrated.
        It does not publish a trimester-by-trimester cup count. This site will
        not invent one.
      </p>

      <h2 id="while-breastfeeding">While breastfeeding</h2>
      <p>
        The same National Academies table sets lactation, ages 14 to 50, at 3.8
        litres of total water a day. About 0.7 litres comes from food and about
        3.1 litres from beverages. That is the highest adequate intake in the
        table. Mayo Clinic again says breastfeeding may raise fluid needs,
        without its own litre figure.
      </p>

      <h2 id="in-litres-cups-and-ounces">In litres, cups and ounces</h2>
      <table>
        <caption>
          Adequate intake for total water. Cups are US cups, about 237 ml.
        </caption>
        <thead>
          <tr>
            <th></th>
            <th>Total water</th>
            <th>From drinks</th>
            <th>About, total</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Pregnancy</td>
            <td>3.0 L</td>
            <td>2.3 L</td>
            <td>about 13 US cups, 101 fl oz</td>
          </tr>
          <tr>
            <td>Breastfeeding</td>
            <td>3.8 L</td>
            <td>3.1 L</td>
            <td>about 16 US cups, 128 fl oz</td>
          </tr>
          <tr>
            <td>Women, not pregnant</td>
            <td>2.7 L</td>
            <td>2.2 L</td>
            <td>about 11.5 US cups, 91 fl oz</td>
          </tr>
        </tbody>
      </table>
      <p>
        The non-pregnant row is there so the change is visible. Detail on how
        those adult numbers were set is on the{' '}
        <Link href="/guides/water-intake-guidelines">guidelines page</Link>.
      </p>

      <h2 id="signs-you-may-need-more">Signs you may need more</h2>
      <p>
        Mayo Clinic lists thirst, dark urine, headache and dizziness as signs
        fluid intake may be low, and confusion in more serious cases. Vomiting
        in pregnancy can outrun what you can sip. That is a reason to call your
        midwife or doctor, not a reason to force a calculator result. Ordinary
        dehydration signs, written for adults in general, are on the{' '}
        <Link href="/guides/dehydration">dehydration page</Link>.
      </p>

      <h2 id="when-to-talk-to-your-doctor-or-midwife">
        When to talk to your doctor or midwife
      </h2>
      <p>
        Talk to them before you set a daily target if you have swelling, high
        blood pressure, kidney disease, vomiting you cannot keep ahead of, or
        anyone has told you to limit fluids. The 3.0 litre and 3.8 litre figures
        describe groups of healthy people. They do not know your chart.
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
          <a
            href={NATIONAL_ACADEMIES_WATER_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            National Academies, Dietary Reference Intakes for Water
          </a>
          . Pregnancy 3.0 L/day total water (0.7 L food, 2.3 L beverages).
          Lactation 3.8 L/day (0.7 L food, 3.1 L beverages).
        </li>
        <li>
          <a href={MAYO_WATER_URL} target="_blank" rel="noopener noreferrer">
            Mayo Clinic, Water: How much should you drink every day?
          </a>{' '}
          Updated 21 January 2026. Pregnancy and breastfeeding may increase
          fluid needs. No separate numeric target on that page.
        </li>
      </ul>
      <p>
        Last reviewed 17 December 2026. Not medical advice. Ask your doctor or
        midwife before you change how much you drink.
      </p>
    </GuideReading>
  )
}
