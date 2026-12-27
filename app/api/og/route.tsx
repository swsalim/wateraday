import { NextRequest } from 'next/server'

import { renderOgImage } from '@/lib/og/image'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const title =
      searchParams.get('title')?.slice(0, 100) ||
      'How much water should you drink a day?'
    const kicker = searchParams.get('kicker')?.slice(0, 40) || 'Water a Day'

    return renderOgImage({ title, kicker })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    console.log(message)
    return new Response('Failed to generate the image', { status: 500 })
  }
}
