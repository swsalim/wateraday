import Link from 'next/link'
import {
  ArrowsLeftRight,
  Baby,
  Barbell,
  BookOpen,
  DropHalf,
  Heart,
  Scales,
  Warning,
} from '@phosphor-icons/react/ssr'

import { Mark } from '@/components/Mark'

import { siteConfig } from '@/config/site'
import { DailyWaterHero } from '@/components/DailyWaterHero'
import { WaveDivider } from '@/components/craft/WaveDivider'
import { BodyWaterStory } from '@/components/home/BodyWaterStory'
import { DailyGuidelines } from '@/components/home/DailyGuidelines'
import { HomeConverter } from '@/components/home/HomeConverter'
import { HomeSourcesFaq } from '@/components/home/HomeSourcesFaq'
import { HydrationBalance } from '@/components/home/HydrationBalance'
import { MeasurementWall } from '@/components/home/MeasurementWall'
import { WaterFactors } from '@/components/home/WaterFactors'
import { YourDayInWater } from '@/components/home/YourDayInWater'
import JsonLd from '@/components/StructuredData/JsonLd'
import WebsiteJsonLd from '@/components/StructuredData/WebsiteJsonLd'

import type { Metadata } from 'next'

const homeTitle =
  'Water Intake Calculator: How Much Water Should You Drink a Day? | Water a Day'
const homeDescription =
  'Free water intake calculator. Estimate how much water you should drink a day by weight, height, age, sex and activity, in litres, cups and ounces.'
const homeUrl = siteConfig.url.origin

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: {
    canonical: `${homeUrl}/`,
  },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: `${homeUrl}/`,
  },
  twitter: {
    title: homeTitle,
    description: homeDescription,
  },
}

const guides: {
  href: string
  title: string
  body: string
  icon: typeof BookOpen
}[] = [
  {
    href: '/water-intake-guidelines',
    title: 'Health guidelines',
    body: 'What the National Academies and Mayo Clinic say about daily water, in litres, cups and ounces.',
    icon: BookOpen,
  },
  {
    href: '/water-intake-by-weight',
    title: 'Ounces, cups and weight',
    body: 'How many ounces, cups and liters a day, then the half-your-weight rule and its limits.',
    icon: Scales,
  },
  {
    href: '/drinking-too-much-water',
    title: 'Too much water',
    body: 'How much water is too much in a day, the signs of drinking past thirst, and when to get help.',
    icon: Warning,
  },
  {
    href: '/water-intake-with-creatine',
    title: 'Creatine and water',
    body: 'How much water to mix with a creatine dose, how much to drink across the day, and what research says about dehydration.',
    icon: Barbell,
  },
  {
    href: '/water-intake-for-kids',
    title: 'Water for children',
    body: 'Adequate intakes by age for children and teens. The adult calculator does not apply here.',
    icon: Baby,
  },
  {
    href: '/water-intake-pregnancy',
    title: 'Pregnancy and breastfeeding',
    body: 'How total water needs change in pregnancy and while breastfeeding, and when to ask a clinician.',
    icon: Heart,
  },
  {
    href: '/dehydration',
    title: 'Dehydration signs',
    body: 'Thirst, urine colour, fatigue, how to rehydrate, and when to get medical help.',
    icon: DropHalf,
  },
  {
    href: '/volume-converter',
    title: 'Volume converter',
    body: 'Convert litres, cups, ounces and gallons when a guideline is in a unit you do not use.',
    icon: ArrowsLeftRight,
  },
]

export default async function Home() {
  return (
    <>
      <WebsiteJsonLd
        company={siteConfig.siteName}
        url={`${homeUrl}/`}
      />
      <JsonLd id="webapp-jsonld">
        {{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'Water Intake Calculator',
          url: `${homeUrl}/`,
          description: homeDescription,
          applicationCategory: 'HealthApplication',
          operatingSystem: 'Any',
          isAccessibleForFree: true,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
          publisher: {
            '@type': 'Organization',
            name: siteConfig.siteName,
            url: `${homeUrl}/`,
          },
        }}
      </JsonLd>

      <DailyWaterHero />
      <HomeSourcesFaq />
      <WaveDivider fillClassName="fill-ice dark:fill-paper-2" />

      <YourDayInWater />
      <WaveDivider fillClassName="fill-band" />

      <BodyWaterStory />
      <WaveDivider fillClassName="fill-mist dark:fill-paper" />

      <WaterFactors />
      <WaveDivider fillClassName="fill-paper-3" />

      <HydrationBalance />
      <WaveDivider fillClassName="fill-foam dark:fill-surface" />

      <DailyGuidelines />
      <WaveDivider fillClassName="fill-mist dark:fill-paper" />

      <HomeConverter />
      <WaveDivider fillClassName="fill-ice dark:fill-paper-2" />

      <MeasurementWall />
      <WaveDivider fillClassName="fill-band" />

      {/* Guides */}
      <section className="bg-band text-band-ink">
        <div className="mx-auto max-w-[1400px] px-4 py-16 md:px-8 md:py-24">
          <h2 className="font-heading text-[clamp(2rem,5vw,3.25rem)] font-bold tracking-tight text-foam">
            Water intake guides
          </h2>
          <ul className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {guides.map((g) => (
              <li key={g.href} className="min-w-0 border-t border-band-muted/40 pt-5">
                <Link
                  href={g.href}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
                >
                  <Mark icon={g.icon} className="mb-3 text-aqua" />
                  <h3 className="font-heading text-xl font-bold text-foam group-hover:text-aqua">
                    {g.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-band-muted">
                    {g.body}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
