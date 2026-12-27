import type { Metadata } from 'next'
import Link from 'next/link'

import { siteConfig } from '@/config/site'
import { absoluteUrl } from '@/lib/utils'
import { RelatedLinks } from '@/components/Directory'
import BreadcrumbJsonLd from '@/components/StructuredData/BreadcrumbJsonLd'
import FaqJsonLd from '@/components/StructuredData/FaqJsonLd'
import WebAppJsonLd from '@/components/StructuredData/WebAppJsonLd'
import { OzToLitersConverter } from '@/components/tools/OzToLitersConverter'
import { WaterToolLayout } from '@/components/tools/WaterToolLayout'

const PATH = '/oz-to-liters'
const title = 'Oz to Liters Water Converter & Bottle Chart | Water a Day'
const description =
  'Convert US fluid ounces to liters, milliliters, and 8-oz cups for drinking water. Includes one-tap presets for 16.9, 24, 32, 40, 64 and 128 oz bottles.'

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
    question: 'How many liters is 64 oz of water?',
    answer:
      '64 US fluid ounces of water equals 1.89 liters (1,893 mL), which is half a US gallon or eight 8-oz glasses.',
  },
  {
    question: 'How many liters is 40 oz of water?',
    answer:
      '40 US fluid ounces equals 1.18 liters (1,183 mL), or five 8-oz cups—the size of a popular 40 oz insulated tumbler.',
  },
  {
    question: 'How many ounces are in 1 liter of water?',
    answer:
      'One liter equals 33.81 US fluid ounces (or 35.20 UK imperial fluid ounces). Two liters equals 67.63 US fluid ounces.',
  },
  {
    question: 'What is the difference between US fl oz and UK imperial fl oz?',
    answer:
      'A US fluid ounce is 29.5735 mL, whereas a UK imperial fluid ounce is slightly smaller at 28.4131 mL. This converter uses US fluid ounces, the standard on US bottle labels and hydration guides.',
  },
] as const

const chartRows = [
  { oz: 16, l: '0.47 L', ml: '473 mL', cups: '2.0', note: '1 US pint' },
  {
    oz: 16.9,
    l: '0.50 L',
    ml: '500 mL',
    cups: '2.1',
    note: 'Standard water bottle',
  },
  { oz: 20, l: '0.59 L', ml: '591 mL', cups: '2.5', note: 'Medium bottle' },
  { oz: 24, l: '0.71 L', ml: '710 mL', cups: '3.0', note: 'Sport bottle' },
  { oz: 32, l: '0.95 L', ml: '946 mL', cups: '4.0', note: '1 US quart' },
  { oz: 40, l: '1.18 L', ml: '1,183 mL', cups: '5.0', note: '40 oz tumbler' },
  { oz: 48, l: '1.42 L', ml: '1,420 mL', cups: '6.0', note: '6 glasses' },
  {
    oz: 64,
    l: '1.89 L',
    ml: '1,893 mL',
    cups: '8.0',
    note: 'Half US gallon (8×8)',
  },
  { oz: 80, l: '2.37 L', ml: '2,366 mL', cups: '10.0', note: '10 glasses' },
  {
    oz: 100,
    l: '2.96 L',
    ml: '2,957 mL',
    cups: '12.5',
    note: 'Nearly 3 liters',
  },
  {
    oz: 128,
    l: '3.79 L',
    ml: '3,785 mL',
    cups: '16.0',
    note: '1 US liquid gallon',
  },
]

export default function OzToLitersPage() {
  return (
    <>
      <WebAppJsonLd
        name="Drinking-Water Oz to Liters Converter"
        path={PATH}
        description={description}
      />
      <BreadcrumbJsonLd
        itemListElements={[
          { position: 1, name: 'Home', item: absoluteUrl('/') },
          { position: 2, name: 'Tools', item: absoluteUrl('/') },
          { position: 3, name: 'Oz to liters', item: absoluteUrl(PATH) },
        ]}
      />
      <FaqJsonLd faqs={faqs} />

      <WaterToolLayout
        breadcrumb="Oz to liters"
        title="Drinking-water oz to liters converter"
        intro="Convert US fluid ounces to liters, milliliters and 8-oz cups in one tap—built specifically for water bottles, tumblers and daily hydration goals."
        tool={<OzToLitersConverter />}
        related={
          <RelatedLinks
            hrefs={[
              '/water-bottle-calculator',
              '/volume-converter',
              '/guides/how-many-glasses-of-water-a-day',
            ]}
          />
        }
      >
        <h2>Common water bottle &amp; daily intake conversion chart</h2>
        <div
          role="region"
          aria-label="Water bottle conversions"
          tabIndex={0}
          className="overflow-x-auto"
        >
          <table className="min-w-max">
            <caption>
              US fluid ounces to liters, milliliters and 8-oz cups
            </caption>
            <thead>
              <tr>
                <th>US fl oz</th>
                <th>Liters</th>
                <th>Milliliters</th>
                <th>8-oz cups</th>
                <th>Common size</th>
              </tr>
            </thead>
            <tbody>
              {chartRows.map((row) => (
                <tr key={row.oz}>
                  <td>{row.oz} oz</td>
                  <td>{row.l}</td>
                  <td>{row.ml}</td>
                  <td>{row.cups}</td>
                  <td>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>How to match ounces to daily guidelines</h2>
        <p>
          Health guidelines such as the{' '}
          <Link href="/guides/water-intake-guidelines">
            National Academies adequate intakes
          </Link>{' '}
          are published in liters (3.7 L total water for men, 2.7 L for women),
          while most US bottles are labeled in fluid ounces. Use the{' '}
          <Link href="/#calculator">daily water intake calculator</Link> to
          estimate your personal target, or see{' '}
          <Link href="/guides/how-many-glasses-of-water-a-day">
            how many glasses of water a day
          </Link>{' '}
          that represents.
        </p>

        <h2>Frequently asked questions</h2>
        {faqs.map((faq) => (
          <div key={faq.question}>
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </div>
        ))}
        <p className="text-sm text-ink-3">
          This tool converts volumes only. It does not prescribe a daily water
          intake or replace medical advice.
        </p>
      </WaterToolLayout>
    </>
  )
}
