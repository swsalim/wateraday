import { ogContentType, ogSize, renderOgImage } from '@/lib/og/image'

export const alt = 'Water a Day hydration guides'
export const size = ogSize
export const contentType = ogContentType

export default async function Image() {
  return renderOgImage({
    title: 'Hydration guides for water intake, health and fitness',
    kicker: 'Guides',
  })
}
