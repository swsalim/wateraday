import Link from 'next/link'
import { BookOpen, Question } from '@phosphor-icons/react/ssr'

import { Mark } from '@/components/Mark'

export const MAYO_WATER_URL =
  'https://www.mayoclinic.org/healthy-lifestyle/nutrition-and-healthy-eating/in-depth/water/art-20044256'
export const NATIONAL_ACADEMIES_WATER_URL =
  'https://www.nationalacademies.org/read/10925/chapter/6'

export type Faq = {
  question: string
  answer: string
  link?: { href: string; label: string }
}

export const homeFaqs: Faq[] = [
  {
    question: 'How do I calculate my daily water intake?',
    answer:
      'Enter your sex, age, weight, height and activity level in the calculator above. It works out your resting energy needs with the Mifflin–St Jeor equation, then multiplies that figure by an activity factor: 1.2 for low, 1.55 for moderate, 1.725 for high and 1.9 for very high. The result is shown as millilitres, which the page converts to litres, cups, glasses and bottles.',
  },
  {
    question:
      'How much water should I drink a day according to the Mayo Clinic?',
    answer:
      'Mayo Clinic says some studies suggest the average healthy adult will get enough water by taking in about 11.5 cups (2.7 litres) to 15.5 cups (3.7 litres) of total fluid a day, from all sources including drinking water. It adds that the right amount depends on things like body type, activity level and environment.',
  },
  {
    question: 'Do food and other drinks count toward my daily water intake?',
    answer:
      'Yes. The National Academies count drinking water, other beverages and the moisture in food as total water. Mayo Clinic says tea, coffee and milk help keep you hydrated and count toward your daily fluid, and that food provides about 20% of the water you need each day.',
  },
  {
    question: 'Does exercise or hot weather change how much water I need?',
    answer:
      'Usually, yes. The National Academies note that people who are physically active or exposed to hot environments need more total water. Mayo Clinic advises drinking water before, during and after a workout, and drinking more than usual in hot or humid weather. In the calculator, choosing a higher activity level raises your estimate.',
  },
  {
    question: 'Is eight glasses of water a day enough for everyone?',
    answer:
      'Not for everyone. Mayo Clinic calls the eight-glasses-a-day advice easy to remember and a good goal, but says some people may need less fluid and others may need more.',
  },
  {
    question: 'How much water should I drink with creatine?',
    answer:
      'The International Society of Sports Nutrition position stand on creatine (Kreider and colleagues, 2017) does not set an extra drinking target. It reports that creatine loading holds about 0.5 to 1.0 litre of water in the short term, in line with the small weight gain people see, and that studies have not shown creatine raises the risk of dehydration or cramp. Keep using thirst and your usual daily total. Do not add a fixed number of ounces on top.',
    link: {
      href: '/water-intake-with-creatine',
      label: 'See the full creatine and water guide',
    },
  },
  {
    question: 'Is the calculator result a medical recommendation?',
    answer:
      'No. It is a general estimate for adults, and individual needs vary. If you have kidney disease, a heart condition or another reason to limit or increase fluids, follow the advice of your healthcare professional.',
  },
]

const linkClass =
  'font-semibold text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus'

export function HomeSourcesFaq() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.link ? `${faq.answer} ${faq.link.label}.` : faq.answer,
      },
    })),
  }

  return (
    <section
      className="bg-foam dark:bg-surface"
      aria-labelledby="sources-heading"
    >
      <script
        id="faq-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <div className="mx-auto max-w-[1400px] px-4 py-16 md:px-8 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sources */}
          <div className="min-w-0 lg:col-span-5">
            <Mark icon={BookOpen} size={36} className="mb-4" />
            <h2
              id="sources-heading"
              className="font-heading text-[clamp(1.75rem,4vw,2.75rem)] font-bold tracking-tight text-ink"
            >
              What health sources say about daily water intake
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-2 md:text-lg">
              The{' '}
              <a
                href={NATIONAL_ACADEMIES_WATER_URL}
                className={linkClass}
                target="_blank"
                rel="noopener noreferrer"
              >
                National Academies of Sciences, Engineering, and Medicine
              </a>{' '}
              set an adequate intake for total water of about 3.7 litres a day
              for men and 2.7 litres a day for women. Total water includes
              drinking water, other beverages and the moisture in food.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-2 md:text-lg">
              <a
                href={MAYO_WATER_URL}
                className={linkClass}
                target="_blank"
                rel="noopener noreferrer"
              >
                Mayo Clinic
              </a>{' '}
              says some studies suggest the average healthy adult will get
              enough water by taking in about 11.5 cups (2.7 litres) to 15.5
              cups (3.7 litres) of total fluid a day, from all sources. It also
              notes that needs vary with health, age, activity and weather.
            </p>
            <p className="mt-6 text-base leading-relaxed text-ink-2">
              Want to know how we arrived at your number?{' '}
              <Link href="/about" className={linkClass}>
                Read how the calculator works
              </Link>
              .
            </p>
            <p className="mt-6 border-t border-rule pt-4 text-sm leading-relaxed text-ink-3">
              This calculator gives a general estimate for information only and
              is not medical advice.
            </p>
          </div>

          {/* FAQ */}
          <div className="min-w-0 lg:col-span-7">
            <Mark icon={Question} size={36} className="mb-4" />
            <h2
              id="faq-heading"
              className="font-heading text-[clamp(1.75rem,4vw,2.75rem)] font-bold tracking-tight text-ink"
            >
              Water intake questions
            </h2>
            <dl className="mt-6 border-t border-rule">
              {homeFaqs.map((faq) => (
                <div key={faq.question} className="border-b border-rule py-5">
                  <dt className="font-heading text-lg font-bold tracking-tight text-ink md:text-xl">
                    {faq.question}
                  </dt>
                  <dd className="mt-2 text-base leading-relaxed text-ink-2">
                    {faq.answer}
                    {faq.link ? (
                      <>
                        {' '}
                        <Link href={faq.link.href} className={linkClass}>
                          {faq.link.label}
                        </Link>
                        .
                      </>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
