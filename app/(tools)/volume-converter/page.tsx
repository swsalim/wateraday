/* Hallmark · genre: editorial · macrostructure: Workbench · design-system: design.md · designed-as-app */
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from '@phosphor-icons/react/ssr'

import { ConversionMetrics } from '@/config/metrics'
import { siteConfig } from '@/config/site'
import { convertValue, getMetricFromSlug } from '@/lib/metrics'
import { absoluteUrl } from '@/lib/utils'
import { RelatedLinks } from '@/components/Directory'
import ArticleJsonLd from '@/components/StructuredData/ArticleJsonLd'
import WebsiteJsonLd from '@/components/StructuredData/WebsiteJsonLd'
import { TableConversion } from '@/components/TableConversion'
import { VolumeWorkbench } from '@/components/tools/VolumeWorkbench'
import { WaterToolLayout } from '@/components/tools/WaterToolLayout'

const config = {
  title:
    'Liquid Volume Converter: Litres, Cups, Ounces and Gallons | Water a Day',
  description:
    'Convert litres, millilitres, cups, fluid ounces, gallons, quarts, pints, tablespoons and teaspoons. US and imperial units, with formulas and tables.',
  url: absoluteUrl('/volume-converter'),
}

export const metadata: Metadata = {
  title: { absolute: config.title },
  description: config.description,
  alternates: {
    canonical: config.url,
  },
  openGraph: {
    title: config.title,
    description: config.description,
    url: config.url,
    images: [
      {
        url: new URL(absoluteUrl(`/api/og?title=${config.title}`)),
        width: siteConfig.openGraph.width,
        height: siteConfig.openGraph.height,
        alt: siteConfig.openGraph.imageAlt,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    title: config.title,
    description: config.description,
    card: 'summary_large_image',
    creator: siteConfig.creator,
    images: [
      {
        url: new URL(absoluteUrl(`/api/og?title=${config.title}`)),
        width: siteConfig.openGraph.width,
        height: siteConfig.openGraph.height,
        alt: siteConfig.openGraph.imageAlt,
      },
    ],
  },
}
export default async function Home() {
  return (
    <>
      <WebsiteJsonLd
        company={siteConfig.siteName}
        url={absoluteUrl('/volume-converter')}
      />
      <ArticleJsonLd
        description={config.description}
        title={config.title}
        cover={absoluteUrl(`/api/og?title=${config.title}`)}
        publishedAt="2022-04-22"
        reviewedBy="Yuyu"
      />

      <WaterToolLayout
        breadcrumb="Volume converter"
        title="Liquid volume converter"
        intro="Convert litres, cups, fluid ounces and gallons. Choose US or imperial units to match your bottle, recipe or hydration goal."
        tool={<VolumeWorkbench />}
        related={
          <RelatedLinks
            hrefs={[
              '/oz-to-liters',
              '/water-bottle-calculator',
              '/#calculator',
            ]}
          />
        }
      >
        <h2>Common conversions</h2>
        <div className="not-prose grid gap-3 sm:grid-cols-2">
          {[
            ['liter', 'us-fluid-ounce'],
            ['us-fluid-ounce', 'liter'],
            ['liter', 'us-legal-cup'],
            ['milliliter', 'us-legal-cup'],
            ['liter', 'us-liquid-gallon'],
            ['milliliter', 'liter'],
          ].map(([from, to]) => (
            <Link
              key={from + to}
              href={`/volume/${from}/${to}`}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-rule bg-surface p-4 hover:border-teal-700"
            >
              <span>
                <span className="block text-sm text-ink-2">
                  1 {getMetricFromSlug(from)?.name}
                </span>
                <span className="font-heading text-lg font-bold text-ink">
                  ≈ {convertValue(1, from, to)} {getMetricFromSlug(to)?.plural}
                </span>
              </span>
              <ArrowRight
                aria-hidden
                className="link-arrow shrink-0 text-teal-700 dark:text-aqua"
                size={22}
              />
            </Link>
          ))}
        </div>
        <h2>US vs imperial units</h2>
        <table>
          <caption>How much liquid each unit holds</caption>
          <thead>
            <tr>
              <th>Measure</th>
              <th>US</th>
              <th>Imperial</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Gallon</th>
              <td>3.78541 L</td>
              <td>4.54609 L</td>
            </tr>
            <tr>
              <th scope="row">Cup</th>
              <td>240 mL (legal)</td>
              <td>284.13 mL</td>
            </tr>
            <tr>
              <th scope="row">Fluid ounce</th>
              <td>29.5735 mL</td>
              <td>28.4131 mL</td>
            </tr>
          </tbody>
        </table>
        <h3>How many ounces are in a liter?</h3>
        <p>
          One liter is about 33.814 US fluid ounces or 35.195 imperial fluid
          ounces. A US fluid ounce is 1/128 of a US gallon. It measures volume,
          not weight.
        </p>
        <p>
          A liter (L) is the volume of a cube 10 centimeters on each side. For
          daily hydration, use the{' '}
          <Link href="/#calculator">water intake calculator</Link> or learn the{' '}
          <Link href="/guides/dehydration">signs of dehydration</Link>.
        </p>
        <h2>How to convert units of volume</h2>
        <p>
          Multiply the amount by the conversion ratio for your pair of units.
          For example, 2 liters × 1,000 milliliters per liter = 2,000
          milliliters.
        </p>
        <h2 id="conversion-table" className="scroll-mt-24">
          Volume conversion table
        </h2>
        <p>
          Choose a starting unit to see its equivalents. Select any result for
          its formula and a full table.
        </p>
        <div className="not-prose grid items-start gap-3 sm:grid-cols-2">
          {ConversionMetrics.map((metric) => (
            <details
              key={metric.slug}
              name="volume-tables"
              className="rounded-xl border border-rule bg-surface"
            >
              <summary className="cursor-pointer p-4 font-semibold text-ink">
                {metric.name}
              </summary>
              <TableConversion slug={metric.slug} />
            </details>
          ))}
        </div>
      </WaterToolLayout>
    </>
  )
}
