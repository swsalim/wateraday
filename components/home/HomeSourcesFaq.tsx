import Link from 'next/link'
import { ArrowUpRight, Plus } from '@phosphor-icons/react/ssr'

import FaqJsonLd from '@/components/StructuredData/FaqJsonLd'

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
      href: '/guides/water-intake-with-creatine',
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
  'font-semibold text-teal-700 underline underline-offset-4 dark:text-aqua'

export function HomeSourcesFaq() {
  return (
    <section
      className="bg-foam dark:bg-surface"
      aria-labelledby="sources-heading"
    >
      <FaqJsonLd faqs={homeFaqs} />
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Sources */}
          <div className="min-w-0 lg:col-span-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-aqua">
              Adult guidelines
            </p>
            <h2
              id="sources-heading"
              className="font-heading text-3xl font-bold leading-tight tracking-tight text-ink md:text-4xl"
            >
              What counts toward daily water intake?
            </h2>
            <p className="mt-4 leading-relaxed text-ink-2">
              The National Academies count water in food and other drinks, not
              just the water in your glass.
            </p>
            <figure className="mt-5 rounded-3xl bg-band p-6 text-foam">
              <figcaption className="text-sm text-ice">
                Adequate daily intake from all sources
              </figcaption>
              <dl className="my-5 grid grid-cols-2 divide-x divide-white/25">
                {['Women', 'Men'].map((label, index) => (
                  <div key={label} className="flex flex-col-reverse last:pl-5">
                    <dt className="text-sm text-ice">{label}</dt>
                    <dd className="font-heading text-4xl font-bold">
                      {index ? '3.7' : '2.7'}{' '}
                      <span className="text-2xl text-aqua">L</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <div
                aria-hidden
                className="flex h-3 gap-1 overflow-hidden rounded-full"
              >
                <div className="flex-4 bg-aqua" />
                <div className="flex-1 bg-foam" />
              </div>
              <div className="mt-3 flex flex-wrap justify-between gap-2 text-sm">
                <span className="text-aqua">~80% beverages</span>
                <span>~20% food</span>
              </div>
            </figure>
            <p className="mt-4 text-sm leading-relaxed text-ink-2">
              Individual needs vary with health, age, activity and weather. The
              calculator gives a general estimate, not medical advice.
            </p>
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <a
                href={NATIONAL_ACADEMIES_WATER_URL}
                className={linkClass}
                target="_blank"
                rel="noopener noreferrer"
              >
                National Academies{' '}
                <ArrowUpRight className="inline" aria-hidden />
              </a>
              <a
                href={MAYO_WATER_URL}
                className={linkClass}
                target="_blank"
                rel="noopener noreferrer"
              >
                Mayo Clinic <ArrowUpRight className="inline" aria-hidden />
              </a>
            </p>
          </div>

          {/* FAQ */}
          <div className="min-w-0 lg:col-span-7">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-aqua">
              Frequently asked questions
            </p>
            <h2
              id="faq-heading"
              className="font-heading text-3xl font-bold leading-tight tracking-tight text-ink md:text-4xl"
            >
              Water intake questions
            </h2>
            <div className="mt-6 border-t border-rule">
              {homeFaqs.map((faq, index) => (
                <details
                  open={index === 0}
                  key={faq.question}
                  className="group border-b border-rule"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-heading text-lg font-semibold leading-snug text-ink hover:text-teal-700 dark:hover:text-aqua [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <Plus
                      aria-hidden
                      size={20}
                      className="shrink-0 text-teal-700 group-open:rotate-45 motion-safe:transition-transform dark:text-aqua"
                    />
                  </summary>
                  <p className="pb-5 leading-relaxed text-ink-2">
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
                  </p>
                </details>
              ))}
            </div>
            <Link href="/about" className={`mt-5 inline-block ${linkClass}`}>
              How the calculator works
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
