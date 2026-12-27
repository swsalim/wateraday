import type { Metadata } from 'next'

import { siteConfig } from '@/config/site'
import { WaveDivider } from '@/components/craft/WaveDivider'
import { DailyWaterHero } from '@/components/DailyWaterHero'
import { Library } from '@/components/Directory'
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

const homeTitle = 'Water Intake Calculator: Daily Hydration Needs | Water a Day'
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
    card: 'summary_large_image',
    title: homeTitle,
    description: homeDescription,
  },
}

export default async function Home() {
  return (
    <>
      <WebsiteJsonLd company={siteConfig.siteName} url={`${homeUrl}/`} />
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
      <Library />
      <YourDayInWater />
      <WaveDivider
        className="bg-ice dark:bg-paper-2"
        fillClassName="fill-band"
      />

      <BodyWaterStory />
      <WaveDivider
        className="bg-band"
        fillClassName="fill-mist dark:fill-paper"
      />

      <WaterFactors />
      <HydrationBalance />
      <DailyGuidelines />
      <HomeConverter />
      <MeasurementWall />
      <WaveDivider
        className="bg-ice dark:bg-paper-2"
        fillClassName="fill-band"
      />
    </>
  )
}
