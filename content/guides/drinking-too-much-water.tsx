import type { Metadata } from 'next'
import Link from 'next/link'

import { siteConfig } from '@/config/site'
import { absoluteUrl } from '@/lib/utils'
import { GuideReading } from '@/components/guide/GuideReading'
import { MAYO_WATER_URL } from '@/components/home/HomeSourcesFaq'
import FaqJsonLd from '@/components/StructuredData/FaqJsonLd'

const MAYO_HYPONATREMIA_URL =
  'https://www.mayoclinic.org/diseases-conditions/hyponatremia/symptoms-causes/syc-20373711'
const MAYO_HYPONATREMIA_TREATMENT_URL =
  'https://www.mayoclinic.org/diseases-conditions/hyponatremia/diagnosis-treatment/drc-20373715'

const title = 'How Much Water Is Too Much in a Day? | Water a Day'
const description =
  'How much water is too much in a day, the signs of drinking too much, who is at higher risk, and when to get medical help. Sources cited.'

const linkProps = { target: '_blank', rel: 'noopener noreferrer' } as const

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl('/guides/drinking-too-much-water') },
  openGraph: {
    title,
    description,
    url: absoluteUrl('/guides/drinking-too-much-water'),
    type: 'article',
  },
  twitter: {
    title,
    description,
    card: 'summary_large_image',
    creator: siteConfig.creator,
  },
}

const faqs = [
  {
    question: 'How much water is too much to drink in one hour?',
    answer:
      'Healthy adult kidneys can excrete roughly 0.8 to 1.0 liters of water per hour at maximum rate. Consistently drinking well above that pace without replacing sodium can dilute blood sodium and trigger hyponatremia.',
  },
  {
    question: 'What are the early warning signs of drinking too much water?',
    answer:
      'Early signs of hyponatremia include nausea, vomiting, headache, bloating, and fatigue. Severe cases can cause confusion, drowsiness, or seizures and require immediate emergency medical care.',
  },
  {
    question: 'Who is at highest risk of overhydration?',
    answer:
      'Endurance athletes who overdrink plain water during long events, people with kidney, heart, or liver conditions, and people taking certain diuretics or psychiatric medications have a higher risk of low blood sodium.',
  },
] as const

export default function GuideBody() {
  return (
    <GuideReading>
      <FaqJsonLd faqs={faqs} />

      <p>
        A usual daily estimate is on the{' '}
        <Link href="/#calculator">water intake calculator</Link>. This page is
        about the other end: when more water is the problem. It is general
        information, not a diagnosis.
      </p>

      <h2 id="how-much-is-too-much">How much is too much</h2>
      <p>
        <a href={MAYO_WATER_URL} {...linkProps}>
          Mayo Clinic
        </a>{' '}
        says drinking too much water is rare, and is typically not a problem for
        healthy adults. The people who run into it are often athletes preparing
        for a long or intense workout. When you drink more than your kidneys can
        get rid of, the sodium in your blood becomes too low. That condition is
        hyponatremia, and Mayo Clinic says it can be life-threatening.
      </p>
      <p>
        Mayo Clinic defines hyponatremia as blood sodium below 135
        milliequivalents per litre. A typical range is 135 to 145. Drinking too
        much water is one cause, because it can overwhelm the kidneys. The page
        does not publish a universal daily cap in litres. The ceiling depends on
        how fast you drink, how much sodium you lose in sweat, and whether
        anything else is making you hold water.
      </p>

      <h2 id="signs-of-drinking-too-much">Signs of drinking too much</h2>
      <p>
        Clear urine and a lack of thirst are clues you have had enough. They are
        not, by themselves, an emergency. Hyponatremia is the harm to watch for.{' '}
        <a href={MAYO_HYPONATREMIA_TREATMENT_URL} {...linkProps}>
          Mayo Clinic&apos;s treatment page
        </a>{' '}
        names headaches, nausea and seizures among the problems serious
        hyponatremia can involve, and says a serious acute case needs hospital
        care. Bloating after forcing down glass after glass is a reason to stop,
        not to finish the bottle.
      </p>

      <h2 id="who-is-at-higher-risk">Who is at higher risk</h2>
      <p>
        Mayo Clinic singles out people who drink too much water during endurance
        events such as marathons, ultramarathons and triathlons. You lose sodium
        in sweat, then dilute what is left if you replace only the water. The
        same page says thirst is generally a good guide during a race: drink
        about what you lose in sweat, not a schedule that ignores thirst.
      </p>
      <p>
        People told to limit fluids because of heart or kidney disease are in a
        different situation. This page cannot set their limit. The adult
        adequate intakes on the{' '}
        <Link href="/guides/water-intake-guidelines">guidelines page</Link> are
        for healthy groups, and the{' '}
        <Link href="/water-intake-by-weight">by-weight table</Link> is a common
        rule with no upper caution. Neither is a target to beat.
      </p>

      <h2 id="can-you-drink-too-much-water">Can you drink too much water</h2>
      <p>
        Yes. It is uncommon in ordinary daily life, and it is real. Mayo Clinic
        says overdrinking is typically not a problem for healthy adults, and
        also says the low-sodium state it can cause may be life-threatening.
        Dying from water is not the usual result of a normal day of drinking. It
        is the far end of hyponatremia, most often discussed around endurance
        sport and around medical conditions that make the body hold water.
      </p>
      <p>
        The opposite problem, too little fluid, is more common. Signs and what
        to do about them are on the{' '}
        <Link href="/guides/dehydration">dehydration symptoms</Link> page.
      </p>

      <h2 id="when-to-get-medical-help">When to get medical help</h2>
      <p>
        Get help the same day for confusion, a seizure, repeated vomiting, or a
        severe headache after a long effort where you drank far more than you
        sweated. Call emergency services if someone is hard to wake. Tell the
        clinician how much you drank and whether you have heart or kidney
        disease. Do not try to correct a suspected low-sodium problem by
        swallowing salt on your own.
      </p>

      <h2 id="frequently-asked-questions">Frequently asked questions</h2>
      {faqs.map((faq) => (
        <div key={faq.question}>
          <h3>{faq.question}</h3>
          <p>{faq.answer}</p>
        </div>
      ))}

      <h2 id="sources">Sources</h2>
      <ul>
        <li>
          <a href={MAYO_WATER_URL} {...linkProps}>
            Mayo Clinic, Water: How much should you drink every day?
          </a>{' '}
          Updated 21 January 2026. Drinking too much is rare in healthy adults,
          more often a problem for athletes before long workouts, and can cause
          life-threatening hyponatremia.
        </li>
        <li>
          <a href={MAYO_HYPONATREMIA_URL} {...linkProps}>
            Mayo Clinic, Hyponatremia
          </a>
          . Reviewed 18 July 2025. Sodium below 135 mEq/L, drinking too much
          water as a cause, and higher risk during endurance events. Thirst and
          pale yellow urine as the practical guides.
        </li>
        <li>
          <a href={MAYO_HYPONATREMIA_TREATMENT_URL} {...linkProps}>
            Mayo Clinic, Hyponatremia: diagnosis and treatment
          </a>
          . Headaches, nausea and seizures as problems a serious case can
          involve, and hospital care when it is acute.
        </li>
      </ul>
      <p>
        Last reviewed 18 December 2026. Not medical advice. If you have been
        told to limit fluids, follow that instruction rather than a general
        page.
      </p>
    </GuideReading>
  )
}
