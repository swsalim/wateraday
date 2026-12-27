import { ogContentType, ogSize, renderOgImage } from '@/lib/og/image'

export const alt = 'Urine color hydration chart'
export const size = ogSize
export const contentType = ogContentType

export default async function Image() {
  return renderOgImage({
    title: 'Urine color hydration chart',
    kicker: 'Chart',
  })
}
