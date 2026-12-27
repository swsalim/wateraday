import { notFound } from 'next/navigation'
import { Metric } from '@/types'

import { ConversionMetrics } from '@/config/metrics'
import { getMetricFromSlug } from '@/lib/metrics'
import { ogContentType, ogSize, renderOgImage } from '@/lib/og/image'

export const alt = 'Water a Day volume conversion'
export const size = ogSize
export const contentType = ogContentType

function sentenceUnit(name: string) {
  return name.charAt(0).toUpperCase() + name.slice(1)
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

export default async function Image({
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

  return renderOgImage({
    title: `${sentenceUnit(originalMetric.name)} to ${sentenceUnit(targetMetric.name)}`,
    kicker: 'Converter',
  })
}
