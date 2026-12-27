import { SiteConfig } from 'types'

export const siteConfig: SiteConfig = {
  title: 'How Much Water Should You Drink Daily?',
  description: 'Calculate Your Optimal Daily Hydration Needs in Seconds',
  siteName: 'Water a Day',
  // The apex host 301s to www, so every absolute URL uses www.
  url: new URL('https://www.wateraday.com'),
  openGraph: {
    image: '/images/og-default.png',
    imageAlt: 'Water a Day daily water intake calculator',
    width: '1200',
    height: '630',
  },
  creator: '@swsalim',
}
