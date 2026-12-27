import { ogContentType, ogSize, renderOgImage } from '@/lib/og/image'

export const alt = 'Sweat rate and fluid replacement calculator'
export const size = ogSize
export const contentType = ogContentType

export default async function Image() {
  return renderOgImage({
    title: 'Sweat rate and fluid replacement calculator',
    kicker: 'Calculator',
  })
}
