export const guides = [
  {
    slug: 'how-many-glasses-of-water-a-day',
    title: 'How many glasses of water a day should you drink?',
    intro:
      'Eight 8-oz glasses (64 oz) is a rough guide, not a prescription. See how it compares with National Academies guidelines and what changes your daily needs.',
    category: 'Everyday hydration',
    published: '2026-12-27',
    minutes: 4,
  },
  {
    slug: 'water-intake-guidelines',
    title: 'Recommended daily water intake: what the guidelines say',
    intro:
      'Two public sources, two ways of saying the same adult range, and a clear line between total water and the glass in your hand.',
    category: 'Everyday hydration',
    published: '2026-12-18',
    minutes: 4,
  },
  {
    slug: 'gallon-of-water-a-day',
    title: 'Is a gallon of water a day safe or too much?',
    intro:
      'One US gallon is 128 fluid ounces (3.79 liters). Spread slowly over a full day, healthy kidneys can handle it—but most people do not need a forced gallon challenge.',
    category: 'Everyday hydration',
    published: '2026-12-27',
    minutes: 3,
  },
  {
    slug: 'does-coffee-tea-count-as-water',
    title: 'Does coffee or tea count as water intake?',
    intro:
      'Yes. For most healthy adults, moderate coffee and tea contribute to daily hydration just like other non-alcoholic drinks—despite the persistent myth that caffeine dries you out.',
    category: 'Drinks & nutrition',
    published: '2026-12-27',
    minutes: 3,
  },
  {
    slug: 'electrolyte-water-every-day',
    title: 'Can you drink electrolyte water every day?',
    intro:
      'Electrolytes help replace real sweat or illness losses—but for desk days with normal meals, plain water is usually enough and avoids unnecessary sodium.',
    category: 'Drinks & nutrition',
    published: '2026-12-27',
    minutes: 3,
  },
  {
    slug: 'water-intake-for-weight-loss',
    title: 'How much water to drink to lose weight: what studies show',
    intro:
      'Water is not a fat-burning shortcut, but controlled trials show two modest, realistic ways steady hydration supports a calorie deficit—without extreme gallon rules.',
    category: 'Drinks & nutrition',
    published: '2026-12-27',
    minutes: 3,
  },
  {
    slug: 'dehydration',
    title: 'Dehydration symptoms: signs, causes and how to get rid of it',
    intro:
      'Dehydration happens when you lose more fluid than you take in. Learn how to spot the early signs, replace fluids and recognize when to seek medical help.',
    category: 'Health & safety',
    published: '2022-04-22',
    minutes: 10,
  },
  {
    slug: 'drinking-too-much-water',
    title: 'How much water is too much in a day?',
    intro:
      'There is no single litre that is too much for every adult. The risk is drinking faster than your kidneys can clear, until the sodium in your blood falls.',
    category: 'Health & safety',
    published: '2026-12-18',
    minutes: 4,
  },
  {
    slug: 'water-intake-for-kids',
    title: 'How much water should a child drink a day?',
    intro:
      'Adequate intakes by age, from the National Academies. The adult calculator on this site starts at 18 and does not apply here.',
    category: 'Family',
    published: '2026-12-18',
    minutes: 4,
  },
  {
    slug: 'water-intake-pregnancy',
    title: 'How much water should you drink while pregnant or breastfeeding?',
    intro:
      'The National Academies publish one adequate intake for pregnancy and a higher one for lactation. Mayo Clinic says you may need more fluid, without a separate cup target.',
    category: 'Family',
    published: '2026-12-18',
    minutes: 4,
  },
  {
    slug: 'water-intake-with-creatine',
    title: 'How much water should you drink with creatine?',
    intro:
      'Mix each 3–5 g dose with about a glass of water. Across the day, drink your usual amount for your body weight, activity and the heat. No study has set an extra daily amount for people taking creatine.',
    category: 'Fitness',
    published: '2026-12-18',
    minutes: 9,
  },
] as const
export type Guide = (typeof guides)[number]
export type GuideSlug = Guide['slug']

export function categoryId(name: string) {
  return name.toLowerCase().replace(/[^a-z]+/g, '-')
}
