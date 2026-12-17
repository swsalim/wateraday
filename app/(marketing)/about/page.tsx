import type { Metadata } from 'next'
import Link from 'next/link'
import { User } from '@phosphor-icons/react/ssr'

import { siteConfig } from '@/config/site'
import { absoluteUrl } from '@/lib/utils'
import {
  MAYO_WATER_URL,
  NATIONAL_ACADEMIES_WATER_URL,
} from '@/components/home/HomeSourcesFaq'
import { PageHeader } from '@/components/PageHeader'
import { Prose } from '@/components/Prose'
import { Wrapper } from '@/components/Wrapper'

const config = {
  title: 'About Water a Day: Who Runs It and How the Calculator Works',
  description:
    'Who runs Water a Day, how the water intake calculator estimates your daily intake, the sources behind the guidance, and how to get in touch.',
  url: absoluteUrl('/about'),
}

export const metadata: Metadata = {
  title: { absolute: config.title },
  description: config.description,
  alternates: {
    canonical: config.url,
  },
  openGraph: {
    title: config.title,
    description: config.description,
    url: config.url,
    type: 'website',
  },
  twitter: {
    title: config.title,
    description: config.description,
    card: 'summary_large_image',
    creator: siteConfig.creator,
  },
}

const linkProps = {
  target: '_blank',
  rel: 'noopener noreferrer',
} as const

export default function AboutPage() {
  return (
    <>
      <div className="mx-auto max-w-3xl px-6 py-12 md:px-8 md:py-16">
        <PageHeader
          icon={User}
          title="About Water a Day"
          intro="A free water intake calculator, and a plain explanation of how it works."
          className="text-left"
        />
      </div>

      <Wrapper className="pt-0">
        <Prose className="mx-auto max-w-[65ch]">
          <h2>Who runs this site</h2>
          <p>
            Water a Day is run by{' '}
            <a href="https://www.yuurrific.com" {...linkProps}>
              Yuyu
            </a>
            , an independent site owner who builds and looks after a small
            portfolio of websites. It is a personal project, not a medical or
            healthcare organisation.
          </p>

          <h2>How the calculator works</h2>
          <p>
            The{' '}
            <Link href="/#calculator">water intake calculator</Link> on the
            homepage asks for five things: sex, age, weight, height and
            activity level. You can switch between metric units (kg and cm) and
            US units (lb and inches). The age slider covers adults from 18 to
            100.
          </p>
          <p>
            It starts with the Mifflin–St Jeor equation, which estimates resting
            energy needs in calories:
          </p>
          <ul>
            <li>
              Men: 10 × weight (kg) + 6.25 × height (cm) − 5 × age + 5
            </li>
            <li>
              Women: 10 × weight (kg) + 6.25 × height (cm) − 5 × age − 161
            </li>
          </ul>
          <p>
            It then multiplies that number by an activity factor: 1.2 for low,
            1.55 for moderate, 1.725 for high and 1.9 for very high activity.
            The calculator treats the result as millilitres of water per day,
            and shows it in litres, cups, 300 ml glasses and 750 ml bottles.
            Cups are US cups of about 237 ml.
          </p>
          <p>
            Water a Day uses its own rule of thumb here: one millilitre of
            water for each calorie of that estimate. The National Academies and
            Mayo Clinic do not publish this formula, and it is not a clinical
            measurement. Your result updates as you change the inputs, and
            nothing you enter is saved or sent anywhere by the calculator.
          </p>

          <h2>Sources</h2>
          <p>
            The general guidance on the site draws on two public health
            sources:
          </p>
          <ul>
            <li>
              <a href={NATIONAL_ACADEMIES_WATER_URL} {...linkProps}>
                National Academies of Sciences, Engineering, and Medicine:
                Dietary Reference Intakes for Water
              </a>
              . It sets an adequate intake for total water of about 3.7 litres
              a day for men and 2.7 litres a day for women, counting drinking
              water, other beverages and the moisture in food.
            </li>
            <li>
              <a href={MAYO_WATER_URL} {...linkProps}>
                Mayo Clinic: Water: How much should you drink every day?
              </a>
              . It says some studies suggest the average healthy adult gets
              enough water with about 11.5 cups (2.7 litres) to 15.5 cups (3.7
              litres) of total fluid a day, from all sources.
            </li>
          </ul>
          <p>
            These sources are cited for reference only. They are not connected
            with Water a Day and do not endorse it.
          </p>

          <h2>Not medical advice</h2>
          <p>
            Water a Day is for general information only and is not medical
            advice. If you have a health condition that affects how much fluid
            you should drink, talk to your healthcare professional.
          </p>

          <h2>How we review and update content</h2>
          <p>
            Yuyu writes and updates the pages. Numbers come from public sources
            he can link: the National Academies, Mayo Clinic, and, where a page
            says so, the NHS, CDC, EFSA or a peer-reviewed paper. A page does
            not claim a figure those sources do not state.
          </p>
          <p>
            If a number is wrong, the correction is made on the page and the
            &quot;Last reviewed&quot; date is updated. This is a personal
            project, not a medical organisation. Yuyu is not a clinician, and
            these pages are not a review by one.
          </p>
          <p>Last reviewed 17 December 2026.</p>

          <h2>Contact</h2>
          <p>
            Questions, corrections or suggestions are welcome. You can find
            Yuyu and his other projects at{' '}
            <a href="https://www.yuurrific.com" {...linkProps}>
              yuurrific.com
            </a>
            .
          </p>
        </Prose>
      </Wrapper>
    </>
  )
}
