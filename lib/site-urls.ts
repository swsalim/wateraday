import { guides } from '@/config/guides'
import { ConversionMetrics, isHydrationVolumePair } from '@/config/metrics'
import { siteConfig } from '@/config/site'

/** Paths that belong in sitemap.xml and IndexNow submissions. */
export function getIndexablePaths(): string[] {
  const staticPaths = [
    '/',
    '/guides',
    ...guides.map(({ slug }) => `/guides/${slug}`),
    '/volume-converter',
    '/about',
    '/water-intake-by-weight',
    '/water-bottle-calculator',
    '/oz-to-liters',
    '/urine-color-chart',
    '/sweat-rate-calculator',
  ]

  const volumePaths: string[] = []
  for (const fromMetric of ConversionMetrics) {
    for (const toMetric of ConversionMetrics) {
      if (!isHydrationVolumePair(fromMetric.slug, toMetric.slug)) continue
      volumePaths.push(`/volume/${fromMetric.slug}/${toMetric.slug}`)
    }
  }

  return [...staticPaths, ...volumePaths]
}

export function getIndexableUrls(origin = siteConfig.url.origin): string[] {
  return getIndexablePaths().map((path) =>
    path === '/' ? `${origin}/` : `${origin}${path}`
  )
}
