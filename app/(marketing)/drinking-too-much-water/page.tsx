import type { Metadata } from 'next'
import Link from 'next/link'
import { Warning } from '@phosphor-icons/react/ssr'

import { siteConfig } from '@/config/site'
import { absoluteUrl } from '@/lib/utils'
import { MAYO_WATER_URL } from '@/components/home/HomeSourcesFaq'
import { PageHeader } from '@/components/PageHeader'
import { Prose } from '@/components/Prose'
import { Wrapper } from '@/components/Wrapper'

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
  alternates: { canonical: absoluteUrl('/drinking-too-much-water') },
  openGraph: {
    title,
    description,
    url: absoluteUrl('/drinking-too-much-water'),
    type: 'article',
  },
  twitter: {
    title,
    description,
    card: 'summary_large_image',
    creator: siteConfig.creator,
  },
}

export default function DrinkingTooMuchWaterPage() {
  return (
    <>
      <div className="mx-auto max-w-3xl px-6 py-12 md:px-8 md:py-16">
        <p className="mb-3 text-sm text-ink-3">
          <Link href="/" className="underline underline-offset-4">
            Home
          </Link>
          <span aria-hidden> › </span>
          Guides
          <span aria-hidden> › </span>
          Too much water
        </p>
        <PageHeader
          icon={Warning}
          title="How much water is too much in a day?"
          intro="There is no single litre that is too much for every adult. The risk is drinking faster than your kidneys can clear, until the sodium in your blood falls."
          className="text-left"
        />
      </div>
      <Wrapper className="pt-0">
        <Prose className="mx-auto max-w-[65ch]">
          <p>
            A usual daily estimate is on the{' '}
            <Link href="/#calculator">water intake calculator</Link>. This page
            is about the other end: when more water is the problem. It is
            general information, not a diagnosis.
          </p>

          <h2>How much is too much</h2>
          <p>
            <a href={MAYO_WATER_URL} {...linkProps}>
              Mayo Clinic
            </a>{' '}
            says drinking too much water is rare, and is typically not a
            problem for healthy adults. The people who run into it are often
            athletes preparing for a long or intense workout. When you drink
            more than your kidneys can get rid of, the sodium in your blood
            becomes too low. That condition is hyponatremia, and Mayo Clinic
            says it can be life-threatening.
          </p>
          <p>
            Mayo Clinic defines hyponatremia as blood sodium below 135
            milliequivalents per litre. A typical range is 135 to 145. Drinking
            too much water is one cause, because it can overwhelm the kidneys.
            The page does not publish a universal daily cap in litres. The
            ceiling depends on how fast you drink, how much sodium you lose in
            sweat, and whether anything else is making you hold water.
          </p>

          <h2>Signs of drinking too much</h2>
          <p>
            Clear urine and a lack of thirst are clues you have had enough.
            They are not, by themselves, an emergency. Hyponatremia is the
            harm to watch for.{' '}
            <a href={MAYO_HYPONATREMIA_TREATMENT_URL} {...linkProps}>
              Mayo Clinic&apos;s treatment page
            </a>{' '}
            names headaches, nausea and seizures among the problems serious
            hyponatremia can involve, and says a serious acute case needs
            hospital care. Bloating after forcing down glass after glass is a
            reason to stop, not to finish the bottle.
          </p>

          <h2>Who is at higher risk</h2>
          <p>
            Mayo Clinic singles out people who drink too much water during
            endurance events such as marathons, ultramarathons and triathlons.
            You lose sodium in sweat, then dilute what is left if you replace
            only the water. The same page says thirst is generally a good guide
            during a race: drink about what you lose in sweat, not a schedule
            that ignores thirst.
          </p>
          <p>
            People told to limit fluids because of heart or kidney disease are
            in a different situation. This page cannot set their limit. The
            adult adequate intakes on the{' '}
            <Link href="/water-intake-guidelines">guidelines page</Link> are
            for healthy groups, and the{' '}
            <Link href="/water-intake-by-weight">by-weight table</Link> is a
            common rule with no upper caution. Neither is a target to beat.
          </p>

          <h2>Can you drink too much water</h2>
          <p>
            Yes. It is uncommon in ordinary daily life, and it is real.
            Mayo Clinic says overdrinking is typically not a problem for
            healthy adults, and also says the low-sodium state it can cause
            may be life-threatening. Dying from water is not the usual result
            of a normal day of drinking. It is the far end of hyponatremia,
            most often discussed around endurance sport and around medical
            conditions that make the body hold water.
          </p>
          <p>
            The opposite problem, too little fluid, is more common. Signs and
            what to do about them are on the{' '}
            <Link href="/dehydration">dehydration symptoms</Link> page.
          </p>

          <h2>When to get medical help</h2>
          <p>
            Get help the same day for confusion, a seizure, repeated vomiting,
            or a severe headache after a long effort where you drank far more
            than you sweated. Call emergency services if someone is hard to
            wake. Tell the clinician how much you drank and whether you have
            heart or kidney disease. Do not try to correct a suspected
            low-sodium problem by swallowing salt on your own.
          </p>

          <h2>Sources</h2>
          <ul>
            <li>
              <a href={MAYO_WATER_URL} {...linkProps}>
                Mayo Clinic, Water: How much should you drink every day?
              </a>{' '}
              Updated 21 January 2026. Drinking too much is rare in healthy
              adults, more often a problem for athletes before long workouts,
              and can cause life-threatening hyponatremia.
            </li>
            <li>
              <a href={MAYO_HYPONATREMIA_URL} {...linkProps}>
                Mayo Clinic, Hyponatremia
              </a>
              . Reviewed 18 July 2025. Sodium below 135 mEq/L, drinking too
              much water as a cause, and higher risk during endurance events.
              Thirst and pale yellow urine as the practical guides.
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
            Last reviewed 18 December 2026. Not medical advice. If you have
            been told to limit fluids, follow that instruction rather than a
            general page.
          </p>
        </Prose>
      </Wrapper>
    </>
  )
}
