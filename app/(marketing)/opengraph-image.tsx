import { ogContentType, ogSize, renderOgImage } from '@/lib/og/image'

export const alt = 'Water a Day daily water intake calculator'
export const size = ogSize
export const contentType = ogContentType

export default async function Image() {
  return renderOgImage({
    title: 'How much water should you drink a day?',
    kicker: 'Calculator',
  })
}
