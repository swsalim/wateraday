import { ogContentType, ogSize, renderOgImage } from '@/lib/og/image'

export const alt = 'Oz to liters water converter'
export const size = ogSize
export const contentType = ogContentType

export default async function Image() {
  return renderOgImage({
    title: 'Oz to liters water converter',
    kicker: 'Converter',
  })
}
