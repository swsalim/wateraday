import type { MetadataRoute } from 'next'

import { siteConfig } from '@/config/site'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/api/og'],
      disallow: '/api/',
    },
    sitemap: `${siteConfig.url.origin}/sitemap.xml`,
    host: siteConfig.url.origin,
  }
}
