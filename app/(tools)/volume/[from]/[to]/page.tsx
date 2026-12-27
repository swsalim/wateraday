/* Hallmark · genre: editorial · macrostructure: Workbench · design-system: design.md · designed-as-app */
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Metric } from '@/types'

import { ConversionMetrics, isHydrationVolumePair } from '@/config/metrics'
import { siteConfig } from '@/config/site'
import { convertValue, getMetricFromSlug } from '@/lib/metrics'
import { absoluteUrl } from '@/lib/utils'
import { RelatedLinks } from '@/components/Directory'
import ArticleJsonLd from '@/components/StructuredData/ArticleJsonLd'
import WebsiteJsonLd from '@/components/StructuredData/WebsiteJsonLd'
import { TableConversionRange } from '@/components/TableConversionRange'
import { VolumeWorkbench } from '@/components/tools/VolumeWorkbench'
import { WaterToolLayout } from '@/components/tools/WaterToolLayout'

function sentenceUnit(name: string) {
  return name.charAt(0).toUpperCase() + name.slice(1)
}

function articleFor(name: string) {
  if (/^(us|cubic)/i.test(name)) return 'a'
  return /^[aeiou]/i.test(name) ? 'an' : 'a'
}

export const dynamicParams = false

export async function generateMetadata({
  params,
}: {
  params: Promise<{ from: string; to: string }>
}) {
  const { from, to } = await params
  const originalMetric = getMetricFromSlug(from, ConversionMetrics)
  const targetMetric = getMetricFromSlug(to, ConversionMetrics)

  if (!originalMetric || !targetMetric) {
    notFound()
  }

  const originalMetricName = originalMetric.name
  const targetMetricName = targetMetric.name

  const factor = convertValue(1, from, to)
  const fromTitle = sentenceUnit(originalMetricName)
  const toTitle = sentenceUnit(targetMetricName)
  const config = {
    title: `${fromTitle} to ${toTitle} Converter (${originalMetric.symbol} to ${targetMetric.symbol}) | Water a Day`,
    description: `Convert ${originalMetric.plural} to ${targetMetric.plural}. 1 ${originalMetric.name} = ${factor} ${targetMetric.plural}. Formula, worked example and a conversion table.`,
    url: absoluteUrl(`/volume/${from}/${to}`),
  }

  return {
    title: { absolute: config.title },
    description: config.description,
    openGraph: {
      title: config.title,
      description: config.description,
      images: [
        {
          url: new URL(absoluteUrl(`/api/og?title=${config.title}`)),
          width: siteConfig.openGraph.width,
          height: siteConfig.openGraph.height,
          alt: config.title,
        },
      ],
    },
    twitter: {
      title: config.title,
      description: config.description,
      card: 'summary_large_image',
      creator: siteConfig.creator,
      images: [siteConfig.openGraph.image],
    },
    alternates: {
      canonical: config.url,
    },
    ...(isHydrationVolumePair(from, to)
      ? {}
      : {
          robots: {
            index: false,
            follow: true,
          },
        }),
  }
}

export async function generateStaticParams() {
  const paths: { from: string; to: string }[] = []

  ConversionMetrics.forEach((fromMetric: Metric) => {
    ConversionMetrics.forEach((toMetric: Metric) => {
      if (fromMetric.slug !== toMetric.slug) {
        paths.push({
          from: fromMetric.slug,
          to: toMetric.slug,
        })
      }
    })
  })

  return paths
}

export default async function LiterConversion({
  params,
}: {
  params: Promise<{ from: string; to: string }>
}) {
  const { from, to } = await params
  const originalMetric = getMetricFromSlug(from, ConversionMetrics)
  const targetMetric = getMetricFromSlug(to, ConversionMetrics)

  if (!originalMetric || !targetMetric) {
    notFound()
  }

  const originalMetricName = originalMetric?.name
  const targetMetricName = targetMetric?.name
  const config = {
    title: `Convert ${originalMetricName} to ${targetMetricName} in Seconds`,
    description: `Convert ${originalMetricName} to ${targetMetricName} with the volume conversion calculator, and learn the ${originalMetricName} to ${targetMetricName} formula.`,
    url: absoluteUrl(`/volume/${from}/${to}`),
  }

  return (
    <>
      <WebsiteJsonLd
        company={siteConfig.siteName}
        url={absoluteUrl(`/volume/${from}/${to}`)}
      />
      <ArticleJsonLd
        description={config.description}
        title={config.title}
        cover={absoluteUrl(`/api/og?title=${config.title}`)}
        publishedAt="2022-04-22"
        reviewedBy="Yuyu"
      />

      <WaterToolLayout
        breadcrumb="Volume conversion"
        title={`${sentenceUnit(originalMetricName)} to ${sentenceUnit(targetMetricName)}`}
        intro={`Convert ${originalMetric.plural} to ${targetMetric.plural}. 1 ${originalMetricName} is approximately ${convertValue(1, from, to)} ${targetMetric.plural}.`}
        tool={<VolumeWorkbench key={from + to} fixed from={from} to={to} />}
        related={
          <RelatedLinks
            hrefs={['/volume-converter', '/oz-to-liters', '/#calculator']}
          />
        }
      >
        <h2>
          How to convert {originalMetric.plural} to {targetMetric.plural}
        </h2>
        <p>
          Multiply the volume in {originalMetric.plural} by the conversion
          factor below. The displayed factor is rounded.
        </p>
        <div className="not-prose rounded-2xl bg-ice p-5 text-ink dark:bg-paper-2">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-aqua">
            Formula
          </p>
          <p className="mt-2 font-heading text-xl font-bold">
            {targetMetric.plural} ≈ {originalMetric.plural} ×{' '}
            {convertValue(1, from, to)}
          </p>
          <p className="mt-3 border-t border-rule pt-3">
            Example: 5 {originalMetric.plural} ≈ {convertValue(5, from, to)}{' '}
            {targetMetric.plural}
          </p>
        </div>
        <h2>
          {sentenceUnit(originalMetricName)} to {sentenceUnit(targetMetricName)}{' '}
          conversion table
        </h2>
        <TableConversionRange originalSlug={from} targetSlug={to} />
        <p>
          Going the other way?{' '}
          <Link href={`/volume/${to}/${from}`}>
            Convert {targetMetric.plural} to {originalMetric.plural}
          </Link>
          .
        </p>
        {[originalMetric, targetMetric].map((metric) => (
          <section key={metric.slug}>
            <h3>
              What is {articleFor(metric.name)} {metric.name}?
            </h3>
            {metric.abbreviations && (
              <p>
                Abbreviations:{' '}
                <span
                  dangerouslySetInnerHTML={{ __html: metric.abbreviations }}
                />
              </p>
            )}
            {metric.description && (
              <div dangerouslySetInnerHTML={{ __html: metric.description }} />
            )}
          </section>
        ))}
      </WaterToolLayout>
    </>
  )
}
