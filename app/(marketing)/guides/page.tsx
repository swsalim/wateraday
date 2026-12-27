import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react/ssr'

import { guides } from '@/config/guides'
import { absoluteUrl } from '@/lib/utils'
import { GuideArt } from '@/components/guide/GuideArt'
import { GuideShelf } from '@/components/guide/GuideShelf'

const title = 'Hydration Guides: Water Intake, Health & Fitness'
const description =
  'Explore daily water recommendations, dehydration symptoms, coffee, electrolytes and hydration for children, pregnancy and exercise.'
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl('/guides') },
  openGraph: {
    title,
    description,
    url: absoluteUrl('/guides'),
    type: 'website',
  },
}

export default function GuidesPage() {
  const featured = guides.find(
    (guide) => guide.slug === 'does-coffee-tea-count-as-water'
  )!
  return (
    <>
      <header className="bg-ice dark:bg-paper-2">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 md:grid-cols-2 md:px-8 md:py-14">
          <div>
            <h1 className="font-heading text-5xl font-bold leading-none tracking-tight sm:text-6xl lg:text-7xl">
              Hydration guides
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-2">
              What counts toward your daily water intake? Start with the
              evidence, then see how your routine, health and stage of life
              change what you need.
            </p>
            <Link
              className="group mt-6 inline-flex items-center gap-2 font-bold text-teal-700 dark:text-aqua"
              href="/guides/water-intake-guidelines"
            >
              Start with daily guidelines{' '}
              <ArrowRight aria-hidden className="link-arrow" />
            </Link>
          </div>
          <Link
            href={`/guides/${featured.slug}`}
            className="group grid items-center rounded-3xl bg-surface p-5 shadow-sm sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2"
          >
            <div className="mx-auto w-full max-w-56">
              <GuideArt slug={featured.slug} />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-aqua">
                Featured guide
              </span>
              <h2 className="mt-2 font-serif text-2xl leading-tight lg:text-3xl">
                {featured.title}
              </h2>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                {featured.minutes} min read{' '}
                <ArrowUpRight aria-hidden className="link-arrow" />
              </span>
            </div>
          </Link>
        </div>
      </header>
      <GuideShelf
        cards={Object.fromEntries(
          guides.map((guide) => [
            guide.slug,
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group block"
            >
              <div className="overflow-hidden rounded-2xl bg-paper-2 px-6 py-3">
                <div className="mx-auto flex aspect-[3/2] max-w-72 items-center justify-center motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105">
                  <GuideArt slug={guide.slug} />
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between gap-2 text-sm text-ink-2">
                <span className="font-semibold text-teal-700 dark:text-aqua">
                  {guide.category}
                </span>
                {guide.minutes} min read
              </div>
              <h3 className="mt-2 text-balance font-heading text-2xl font-semibold leading-tight tracking-tight group-hover:underline group-hover:underline-offset-4">
                {guide.title}
              </h3>
            </Link>,
          ])
        )}
      />
    </>
  )
}
