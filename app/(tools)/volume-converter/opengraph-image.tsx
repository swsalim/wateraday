import { ogContentType, ogSize, renderOgImage } from '@/lib/og/image'

export const alt = 'Liquid volume converter'
export const size = ogSize
export const contentType = ogContentType

export default async function Image() {
  return renderOgImage({
    title: 'Liquid volume converter',
    kicker: 'Converter',
  })
}
