import type { GuideSlug } from '@/config/guides'

export const articles = {
  'how-many-glasses-of-water-a-day': () =>
    import('./how-many-glasses-of-water-a-day'),
  'water-intake-guidelines': () => import('./water-intake-guidelines'),
  'gallon-of-water-a-day': () => import('./gallon-of-water-a-day'),
  'does-coffee-tea-count-as-water': () =>
    import('./does-coffee-tea-count-as-water'),
  'electrolyte-water-every-day': () => import('./electrolyte-water-every-day'),
  'water-intake-for-weight-loss': () =>
    import('./water-intake-for-weight-loss'),
  dehydration: () => import('./dehydration'),
  'drinking-too-much-water': () => import('./drinking-too-much-water'),
  'water-intake-for-kids': () => import('./water-intake-for-kids'),
  'water-intake-pregnancy': () => import('./water-intake-pregnancy'),
  'water-intake-with-creatine': () => import('./water-intake-with-creatine'),
} satisfies Record<GuideSlug, () => Promise<unknown>>
