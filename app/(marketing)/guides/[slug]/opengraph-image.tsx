import { notFound } from 'next/navigation'

import { guides } from '@/config/guides'
import { ogContentType, ogSize, renderOgImage } from '@/lib/og/image'

export const alt = 'Water a Day hydration guide'
export const size = ogSize
export const contentType = ogContentType

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }))
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const guide = guides.find((item) => item.slug === slug)
  if (!guide) notFound()

  return renderOgImage({
    title: guide.title,
    kicker: guide.category,
  })
}
