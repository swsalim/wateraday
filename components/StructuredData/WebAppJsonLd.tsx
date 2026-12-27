import { siteConfig } from '@/config/site'
import { absoluteUrl } from '@/lib/utils'

import JsonLd from './JsonLd'

export default function WebAppJsonLd({
  name,
  path,
  description,
}: {
  name: string
  path: string
  description: string
}) {
  return (
    <JsonLd id="webapp-jsonld">
      {{
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name,
        url: absoluteUrl(path),
        description,
        applicationCategory: 'HealthApplication',
        operatingSystem: 'Any',
        isAccessibleForFree: true,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        publisher: {
          '@type': 'Organization',
          name: siteConfig.siteName,
          url: absoluteUrl('/'),
        },
      }}
    </JsonLd>
  )
}
