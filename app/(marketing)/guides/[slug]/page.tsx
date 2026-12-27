import Link from 'next/link'
import { notFound } from 'next/navigation'
import { articles } from '@/content/guides'
import { CalendarBlank, Clock, User } from '@phosphor-icons/react/ssr'

import { categoryId, guides, type GuideSlug } from '@/config/guides'
import { siteConfig } from '@/config/site'
import { absoluteUrl } from '@/lib/utils'
import { RelatedLinks } from '@/components/Directory'
import { GuideArt } from '@/components/guide/GuideArt'
import ArticleJsonLd from '@/components/StructuredData/ArticleJsonLd'
import BreadcrumbJsonLd from '@/components/StructuredData/BreadcrumbJsonLd'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }))
}

async function getGuide(params: Props['params']) {
  const { slug } = await params
  return guides.find((guide) => guide.slug === slug) ?? notFound()
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await getGuide(params)
  return (await articles[slug]()).metadata
}

const related: Record<GuideSlug, GuideSlug[]> = {
  'how-many-glasses-of-water-a-day': [
    'water-intake-guidelines',
    'does-coffee-tea-count-as-water',
    'gallon-of-water-a-day',
  ],
  'water-intake-guidelines': [
    'how-many-glasses-of-water-a-day',
    'water-intake-for-kids',
    'water-intake-pregnancy',
  ],
  'gallon-of-water-a-day': [
    'drinking-too-much-water',
    'water-intake-guidelines',
    'how-many-glasses-of-water-a-day',
  ],
  'does-coffee-tea-count-as-water': [
    'how-many-glasses-of-water-a-day',
    'electrolyte-water-every-day',
    'dehydration',
  ],
  'electrolyte-water-every-day': [
    'dehydration',
    'drinking-too-much-water',
    'water-intake-with-creatine',
  ],
  'water-intake-for-weight-loss': [
    'water-intake-guidelines',
    'does-coffee-tea-count-as-water',
    'gallon-of-water-a-day',
  ],
  dehydration: [
    'electrolyte-water-every-day',
    'drinking-too-much-water',
    'water-intake-for-kids',
  ],
  'drinking-too-much-water': [
    'gallon-of-water-a-day',
    'electrolyte-water-every-day',
    'water-intake-guidelines',
  ],
  'water-intake-for-kids': [
    'dehydration',
    'water-intake-guidelines',
    'water-intake-pregnancy',
  ],
  'water-intake-pregnancy': [
    'water-intake-guidelines',
    'dehydration',
    'water-intake-for-kids',
  ],
  'water-intake-with-creatine': [
    'electrolyte-water-every-day',
    'dehydration',
    'gallon-of-water-a-day',
  ],
}

export default async function GuidePage({ params }: Props) {
  const { slug, title, category, intro, published, minutes } =
    await getGuide(params)
  const { default: Body, metadata } = await articles[slug]()
  return (
    <>
      <ArticleJsonLd
        title={title}
        description={metadata.description ?? intro}
        cover={absoluteUrl(siteConfig.openGraph.image)}
        publishedAt={published}
        reviewedBy="Yuyu"
      />
      <BreadcrumbJsonLd
        itemListElements={[
          { position: 1, name: 'Home', item: absoluteUrl('/') },
          { position: 2, name: 'Guides', item: absoluteUrl('/guides') },
          { position: 3, name: title, item: absoluteUrl(`/guides/${slug}`) },
        ]}
      />
      <article>
        <header className="bg-paper">
          <div className="mx-auto grid max-w-6xl items-center gap-5 px-5 py-8 md:grid-cols-[1.25fr_1fr] md:px-8 md:py-12">
            <div>
              <nav
                aria-label="Breadcrumb"
                className="mb-4 flex gap-2 text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-aqua"
              >
                <Link href="/guides" className="hover:underline">
                  Guides
                </Link>
                <span aria-hidden>/</span>
                <Link
                  href={`/guides#${categoryId(category)}`}
                  className="hover:underline"
                >
                  {category}
                </Link>
              </nav>
              <h1 className="text-balance text-4xl font-extrabold leading-[1.06] tracking-tight lg:text-5xl xl:text-6xl">
                {title}
              </h1>
              <p className="mt-4 max-w-xl leading-relaxed text-ink-2 lg:text-lg">
                {intro}
              </p>
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink-2">
                <span className="flex items-center gap-1.5">
                  <Clock aria-hidden />
                  {minutes} min read
                </span>
                <time
                  dateTime={published}
                  className="flex items-center gap-1.5"
                >
                  <CalendarBlank aria-hidden />
                  {new Date(published).toLocaleDateString('en-US', {
                    dateStyle: 'medium',
                    timeZone: 'UTC',
                  })}
                </time>
                <Link
                  href="/about"
                  className="flex items-center gap-1.5 hover:underline"
                >
                  <User aria-hidden />
                  By Yuyu
                </Link>
              </div>
            </div>
            <div className="mx-auto w-full max-w-64 md:max-w-none">
              <GuideArt slug={slug} />
            </div>
          </div>
        </header>
        <Body />
      </article>
      <RelatedLinks hrefs={related[slug].map((path) => `/guides/${path}`)} />
    </>
  )
}
