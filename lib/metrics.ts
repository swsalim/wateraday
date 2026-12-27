import { ConversionMetricsConfig, Metric } from '@/types'

import { ConversionFactors, ConversionMetrics } from '@/config/metrics'

export function getMetricFromSlug(
  slug: string,
  metrics: ConversionMetricsConfig = ConversionMetrics
): Metric | null {
  const matchingItem = metrics.find((item) => item.slug === slug)
  return matchingItem ?? null
}

export function convertValue(
  value: number,
  fromSlug: string,
  toSlug: string
): string | null {
  const fromFactor = ConversionFactors[fromSlug]
  const toFactor = ConversionFactors[toSlug]

  if (fromFactor === undefined || toFactor === undefined) {
    // Invalid slug provided
    return null
  }

  // Convert the value to the base unit (liters), then to the desired unit
  const valueInBaseUnit = value * fromFactor
  const convertedValue = valueInBaseUnit / toFactor

  // Fixed decimal rounding loses small volumes, e.g. 1 mL in cubic meters.
  if (Math.abs(convertedValue) < 0.1) {
    return Number(convertedValue.toPrecision(6)).toString()
  }
  const roundedValue = parseFloat(convertedValue.toFixed(4))

  // If the rounded value is very close to an integer, round it to the nearest integer
  if (Math.abs(roundedValue - Math.round(roundedValue)) < 0.0009) {
    return Math.round(roundedValue).toString()
  }

  return roundedValue.toString()
}

export function getConversionFactor(fromSlug: string, toSlug: string): number {
  return ConversionFactors[fromSlug] / ConversionFactors[toSlug]
}

export function generateConversionData(startingSlug: string): {
  heading: string
  slug: string
  data: {
    value: string
    slug: string
  }[]
} {
  const data = ConversionMetrics.filter(
    (metric) => metric.slug !== startingSlug
  ) // Exclude the starting metric
    .map((metric) => {
      const convertedValue = convertValue(1, startingSlug, metric.slug)
      if (convertedValue !== null) {
        return {
          value: `${convertedValue} ${getMetricFromSlug(metric.slug, ConversionMetrics)?.name}`,
          slug: metric.slug,
        }
      }
      return null
    })
    .filter((entry) => entry !== null) as {
    value: string
    slug: string
  }[] // Exclude empty entries in case of null conversions

  return {
    heading: `1 ${getMetricFromSlug(startingSlug, ConversionMetrics)?.name}`,
    slug: startingSlug,
    data,
  }
}

export function generateConversionRange(
  originalSlug: string,
  targetSlug: string
): { count: number; toValue: string }[] {
  const result: { count: number; toValue: string }[] = []

  for (let i = 1; i <= 50; i++) {
    const convertedValue = convertValue(i, originalSlug, targetSlug)
    if (convertedValue !== null) {
      result.push({ count: i, toValue: convertedValue })
    }
  }

  return result
}
