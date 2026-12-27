import { ogContentType, ogSize, renderOgImage } from '@/lib/og/image'

export const alt = 'Water intake by weight calculator and chart'
export const size = ogSize
export const contentType = ogContentType

export default async function Image() {
  return renderOgImage({
    title: 'Water intake by weight calculator and chart',
    kicker: 'Calculator',
  })
}
