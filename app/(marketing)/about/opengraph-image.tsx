import { ogContentType, ogSize, renderOgImage } from '@/lib/og/image'

export const alt = 'About Water a Day'
export const size = ogSize
export const contentType = ogContentType

export default async function Image() {
  return renderOgImage({
    title: 'About Water a Day',
    kicker: 'About',
  })
}
