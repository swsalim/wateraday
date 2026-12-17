/* Hallmark · genre: editorial · macrostructure: Workbench · design-system: design.md · designed-as-app */
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowsLeftRight } from '@phosphor-icons/react/ssr'

import { siteConfig } from '@/config/site'
import { absoluteUrl } from '@/lib/utils'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/Card'
import { Container } from '@/components/Container'
import { WaterDrop3D } from '@/components/craft/WaterDrop3D'
import { WaveField } from '@/components/craft/WaveField'
import { PageHeader } from '@/components/PageHeader'
import { Prose } from '@/components/Prose'
import ArticleJsonLd from '@/components/StructuredData/ArticleJsonLd'
import WebsiteJsonLd from '@/components/StructuredData/WebsiteJsonLd'
import { TableConversion } from '@/components/TableConversion'
import { VolumeConverterForm } from '@/components/VolumeConverterForm'
import { Wrapper } from '@/components/Wrapper'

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
      <div className="relative overflow-hidden border-b border-rule bg-linear-to-b from-accent-soft/50 via-paper to-paper">
        <WaveField className="bottom-0 h-20 md:h-28" />
        <div className="relative mx-auto max-w-7xl px-6 py-12 md:px-8 md:py-16">
          <div className="mb-3 flex items-center gap-3">
            <p className="font-heading text-sm font-semibold tracking-tight text-accent">
              Volume tools
            </p>
            <WaterDrop3D size={28} animated={false} />
          </div>
          <PageHeader
            icon={ArrowsLeftRight}
            title="Liquid volume converter"
            intro="Convert litres, cups, fluid ounces and gallons. US and imperial units stay labelled, so a gallon is never the wrong gallon."
            className="text-left"
          />
          <div className="mt-10 w-full min-w-0">
            <div className="grid gap-8 lg:grid-cols-5">
              <div className="min-w-0 lg:col-span-3">
                <VolumeConverterForm />
              </div>
              <div className="grid min-w-0 gap-4 lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>How Many Ounces Are in a Liter?</CardTitle>
                    <CardDescription>
                      Multiply the volume by 33.8141
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="prose prose-p:mt-0">
                    <p>1 Liter ≈ 33.8141 U.S. Fluid Ounces</p>
                    <p>
                      In the UK, a litre is equivalent to 35.195 imperial fluid
                      ounces. This difference arises because the US fluid ounce
                      is slightly larger than the imperial fluid ounce.
                      Specifically, one US fluid ounce equals 29.5735
                      milliliters, whereas one imperial fluid ounce equals
                      28.4131 milliliters.
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>What is a Liter?</CardTitle>
                    <CardDescription>Abbreviation: L</CardDescription>
                  </CardHeader>
                  <CardContent className="prose prose-p:mt-0">
                    <p>
                      A liter, or litre, is a unit of volume in the metric
                      system. A liter is defined as the volume of a cube that is
                      10 centimeters on a side. There are about 3.785 liters in
                      a U.S. gallon.
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>What is an Ounce?</CardTitle>
                    <CardDescription>
                      Common abbreviations: fl oz, oz fl
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="prose prose-p:mt-0">
                    <p>
                      A U.S. fluid ounce is 1/128th of a U.S. gallon. It is not
                      the same as an ounce of weight or an Imperial fluid ounce.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Wrapper>
        <Container>
          <Prose>
            <h2>Common conversions</h2>
            <p>
              These are the pairs people use when a water guideline is written
              in a different unit.
            </p>
            <ul>
              <li>
                <Link href="/volume/liter/us-fluid-ounce">Liters to US fluid ounces</Link>
              </li>
              <li>
                <Link href="/volume/us-fluid-ounce/liter">US fluid ounces to liters</Link>
              </li>
              <li>
                <Link href="/volume/liter/us-legal-cup">Liters to US cups</Link>
              </li>
              <li>
                <Link href="/volume/milliliter/us-legal-cup">Milliliters to US cups</Link>
              </li>
              <li>
                <Link href="/volume/liter/us-liquid-gallon">Liters to US gallons</Link>
              </li>
              <li>
                <Link href="/volume/milliliter/liter">Milliliters to liters</Link>
              </li>
            </ul>
            <h2>US vs imperial units</h2>
            <p>
              A US gallon is about 3.785 litres. An imperial gallon is 4.54609
              litres, about 20% larger. A US fluid ounce is 29.5735 millilitres.
              An imperial fluid ounce is 28.4131 millilitres. A US cup on this
              site is the US legal cup, about 236 millilitres, not an imperial
              cup.
            </p>
            <p>
              The converter names the system in the unit itself. If a recipe or
              a guideline does not say which gallon it means, do not guess.
            </p>
          </Prose>
        </Container>
      </Wrapper>
      <Wrapper className="border-t border-rule">
        <Container>
          <Prose>
            <h2>How to convert units of volume</h2>
            <p>
              There are two steps to convert a unit of volume to a different
              unit. First, you&apos;ll need to find the conversion ratio, which
              is the rate of one unit to another. Check out the{' '}
              <Link href="#conversion-table">conversion tables</Link> below for
              a complete list of conversion ratios. Once you&apos;ve found the
              conversion ratio, multiply the value you want to convert by the
              conversion ratio.
            </p>
            <p>
              For a daily drinking target, use the{' '}
              <Link href="/#calculator">water intake calculator</Link>. A common
              pair is{' '}
              <Link href="/volume/liter/us-liquid-gallon">liters to gallons</Link>
              . Signs of falling behind on fluids are covered in{' '}
              <Link href="/dehydration">dehydration</Link>.
            </p>
          </Prose>
        </Container>
      </Wrapper>
      <Wrapper className="border-t border-rule">
        <Container>
          <Prose>
            <h2 id="conversion-table">Volume conversion table</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              <TableConversion slug="us-liquid-gallon" />
              <TableConversion slug="us-liquid-quart" />
              <TableConversion slug="us-liquid-pint" />
              <TableConversion slug="us-legal-cup" />
              <TableConversion slug="us-fluid-ounce" />
              <TableConversion slug="us-tablespoon" />
              <TableConversion slug="us-teaspoon" />
              <TableConversion slug="cubic-meter" />
              <TableConversion slug="liter" />
              <TableConversion slug="milliliter" />
              <TableConversion slug="imperial-gallon" />
              <TableConversion slug="imperial-quart" />
              <TableConversion slug="imperial-pint" />
              <TableConversion slug="imperial-cup" />
              <TableConversion slug="imperial-fluid-ounce" />
              <TableConversion slug="imperial-tablespoon" />
              <TableConversion slug="imperial-teaspoon" />
              <TableConversion slug="cubic-foot" />
              <TableConversion slug="cubic-inch" />
            </div>
          </Prose>
        </Container>
      </Wrapper>
    </>
  )
}
