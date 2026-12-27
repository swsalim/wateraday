import type { Metadata } from 'next'
import Link from 'next/link'

import { siteConfig } from '@/config/site'
import { absoluteUrl } from '@/lib/utils'
import { RelatedLinks } from '@/components/Directory'
import BreadcrumbJsonLd from '@/components/StructuredData/BreadcrumbJsonLd'
import FaqJsonLd from '@/components/StructuredData/FaqJsonLd'
import WebAppJsonLd from '@/components/StructuredData/WebAppJsonLd'
import { WaterBottleCalculator } from '@/components/tools/WaterBottleCalculator'
import { WaterToolLayout } from '@/components/tools/WaterToolLayout'

const PATH = '/water-bottle-calculator'
const title = 'Water Bottle Refill & Gallon Calculator | Water a Day'
const description =
  'Calculate how many water bottle refills you need per day, how many bottles make a gallon, and a steady hourly hydration pace for any bottle size.'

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
    question: 'How many 16.9 oz bottles of water is a gallon?',
    answer:
      'One US gallon is 128 fluid ounces, which equals 7.57 standard 16.9 oz (500 mL) water bottles—just over seven and a half bottles.',
  },
  {
    question: 'How many 32 oz or 40 oz bottles make a gallon?',
    answer:
      'A US gallon equals exactly 4 bottles of 32 oz (1 quart) water, or 3.2 refills of a 40 oz insulated tumbler.',
  },
  {
    question: 'How many cups of water are in a gallon?',
    answer:
      'There are exactly 16 US cups (8 fl oz each) in one US liquid gallon (128 fl oz, or 3.785 liters).',
  },
  {
    question: 'How many bottles of water should I drink a day?',
    answer:
      'It depends on your bottle size and daily goal. For an 80 oz beverage target, that is about 4.7 standard 16.9 oz bottles, 3.3 bottles of 24 oz, or 2.5 bottles of 32 oz.',
  },
] as const

export default function WaterBottleCalculatorPage() {
  return (
    <>
      <WebAppJsonLd
        name="Water Bottle Refill & Gallon Calculator"
        path={PATH}
        description={description}
      />
      <BreadcrumbJsonLd
        itemListElements={[
          { position: 1, name: 'Home', item: absoluteUrl('/') },
          { position: 2, name: 'Tools', item: absoluteUrl('/') },
          {
            position: 3,
            name: 'Water bottle calculator',
            item: absoluteUrl(PATH),
          },
        ]}
      />
      <FaqJsonLd faqs={faqs} />

      <WaterToolLayout
        breadcrumb="Water bottle calculator"
        title="Water bottle refill & gallon calculator"
        intro="Turn your daily hydration goal into exact bottle refills and a calm hourly pace—without guessing how many 16.9 oz, 24 oz, 32 oz or 40 oz bottles add up to your target."
        tool={<WaterBottleCalculator />}
        related={
          <RelatedLinks
            hrefs={[
              '/oz-to-liters',
              '/guides/gallon-of-water-a-day',
              '/guides/water-intake-guidelines',
            ]}
          />
        }
      >
        <h2>How many bottles of water is a gallon?</h2>
        <p>
          One US liquid gallon is <strong>128 US fluid ounces</strong> (3.785
          liters, or 16 standard 8-oz cups). Use the quick chart below to see
          how many refills of common bottle sizes equal half a gallon (64 oz) or
          a full gallon (128 oz).
        </p>

        <div
          role="region"
          aria-label="Bottle quantities"
          tabIndex={0}
          className="overflow-x-auto"
        >
          <table className="min-w-max">
            <caption>
              Bottles of water per half-gallon (64 oz) and full US gallon (128
              oz)
            </caption>
            <thead>
              <tr>
                <th>Bottle size</th>
                <th>Metric</th>
                <th>For 64 oz (½ gal)</th>
                <th>For 128 oz (1 gal)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>16.9 fl oz (standard plastic)</td>
                <td>500 mL</td>
                <td>3.8 bottles</td>
                <td>7.6 bottles</td>
              </tr>
              <tr>
                <td>20 fl oz</td>
                <td>591 mL</td>
                <td>3.2 bottles</td>
                <td>6.4 bottles</td>
              </tr>
              <tr>
                <td>24 fl oz</td>
                <td>710 mL</td>
                <td>2.7 bottles</td>
                <td>5.3 bottles</td>
              </tr>
              <tr>
                <td>32 fl oz (1 quart)</td>
                <td>946 mL</td>
                <td>2.0 bottles</td>
                <td>4.0 bottles</td>
              </tr>
              <tr>
                <td>40 fl oz (tumbler)</td>
                <td>1.18 L</td>
                <td>1.6 bottles</td>
                <td>3.2 bottles</td>
              </tr>
              <tr>
                <td>1 Liter</td>
                <td>33.8 fl oz</td>
                <td>1.9 bottles</td>
                <td>3.8 bottles</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Pacing your refills safely</h2>
        <p>
          Most healthy adults get about 20% of their total daily water from
          food, so your beverage refills do not need to match the entire{' '}
          <Link href="/guides/water-intake-guidelines">
            National Academies total-water figure
          </Link>{' '}
          by themselves. Aiming for a full gallon every day is unnecessary for
          many smaller or less active adults—see our guide on{' '}
          <Link href="/guides/gallon-of-water-a-day">
            whether a gallon of water a day is safe
          </Link>{' '}
          and{' '}
          <Link href="/guides/drinking-too-much-water">
            signs of drinking too much water
          </Link>
          .
        </p>

        <h2>Frequently asked questions</h2>
        {faqs.map((faq) => (
          <div key={faq.question}>
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </div>
        ))}

        <p className="text-sm text-ink-3">
          Informational only, not medical advice. Consult a clinician if you
          have kidney, heart, or fluid-restriction conditions. Need quick unit
          math? Try our <Link href="/oz-to-liters">oz to liters converter</Link>
          .
        </p>
      </WaterToolLayout>
    </>
  )
}
