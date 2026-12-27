import { ogContentType, ogSize, renderOgImage } from '@/lib/og/image'

export const alt = 'Water bottle refill and gallon calculator'
export const size = ogSize
export const contentType = ogContentType

export default async function Image() {
  return renderOgImage({
    title: 'Water bottle refill and gallon calculator',
    kicker: 'Calculator',
  })
}
