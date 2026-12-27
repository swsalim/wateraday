/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      'how-many-glasses-of-water-a-day',
      'water-intake-guidelines',
      'gallon-of-water-a-day',
      'does-coffee-tea-count-as-water',
      'electrolyte-water-every-day',
      'water-intake-for-weight-loss',
      'dehydration',
      'drinking-too-much-water',
      'water-intake-for-kids',
      'water-intake-pregnancy',
      'water-intake-with-creatine',
    ].map((slug) => ({
      source: `/${slug}`,
      destination: `/guides/${slug}`,
      permanent: true,
    }))
  },
  reactStrictMode: true,
  images: {
    dangerouslyAllowSVG: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'stats.wateraday.com' },
      { protocol: 'https', hostname: 'ik.imagekit.io' },
    ],
    formats: ['image/avif', 'image/webp'],
  },
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
}

export default nextConfig
