import type { MetadataRoute } from 'next'

import { getIndexableUrls } from '@/lib/site-urls'

export default function sitemap(): MetadataRoute.Sitemap {
  return getIndexableUrls().map((url) => ({
    url,
    lastModified: new Date(),
  }))
}
