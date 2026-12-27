import type { Metadata } from 'next'
import Link from 'next/link'

import { siteConfig } from '@/config/site'
import { absoluteUrl } from '@/lib/utils'
import { RelatedLinks } from '@/components/Directory'
import {
  MAYO_WATER_URL,
  NATIONAL_ACADEMIES_WATER_URL,
} from '@/components/home/HomeSourcesFaq'
import BreadcrumbJsonLd from '@/components/StructuredData/BreadcrumbJsonLd'
import FaqJsonLd from '@/components/StructuredData/FaqJsonLd'
import WebAppJsonLd from '@/components/StructuredData/WebAppJsonLd'
import { UrineColorChecker } from '@/components/tools/UrineColorChecker'
import { WaterToolLayout } from '@/components/tools/WaterToolLayout'

const PATH = '/urine-color-chart'
const title = 'Urine Color Hydration Chart & Self-Check | Water a Day'
const description =
  'Interactive 8-shade Armstrong urine color chart to check hydration at a glance, plus vitamin, medication, pregnancy and medical warning signs.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl(PATH) },
  openGraph: {
    title,
    description,
    url: absoluteUrl(PATH),
    type: 'website',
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
    question: 'What color should urine be when you are well hydrated?',
    answer:
      'Pale straw to light transparent yellow (shades 1 to 3 on the 8-point Armstrong scale) indicates adequate hydration for most healthy adults. Completely clear urine all day is not necessary and can indicate overdrinking.',
  },
  {
    question:
      'Why is my urine bright neon yellow even when I drink plenty of water?',
    answer:
      'B-complex vitamins—especially riboflavin (vitamin B2)—and many multivitamins or prenatal supplements turn urine bright fluorescent yellow. That color reflects harmless excess B2 excretion rather than dehydration.',
  },
  {
    question: 'Is a urine color chart reliable during pregnancy?',
    answer:
      'It can be a helpful rough check alongside thirst, but prenatal vitamins often darken or brighten urine to neon yellow. Pregnant and breastfeeding people have higher fluid needs (3.0 L and 3.8 L total water per day per NASEM); always consult a doctor or midwife if urine is persistently dark or you have severe nausea.',
  },
  {
    question: 'When should urine color prompt a doctor visit?',
    answer:
      'Seek medical evaluation if urine is red, pink, cola-colored, cloudy with pain or burning, or stays dark brown even after drinking water—especially if accompanied by fever, flank pain, dizziness, or jaundice.',
  },
] as const

const linkProps = { target: '_blank', rel: 'noopener noreferrer' } as const

export default function UrineColorChartPage() {
  return (
    <>
      <WebAppJsonLd
        name="Interactive Urine Color Hydration Checker"
        path={PATH}
        description={description}
      />
      <BreadcrumbJsonLd
        itemListElements={[
          { position: 1, name: 'Home', item: absoluteUrl('/') },
          { position: 2, name: 'Tools', item: absoluteUrl('/') },
          { position: 3, name: 'Urine color chart', item: absoluteUrl(PATH) },
        ]}
      />
      <FaqJsonLd faqs={faqs} />

      <WaterToolLayout
        breadcrumb="Urine color chart"
        title="Urine color hydration chart"
        intro="A quick visual self-check based on the validated 8-shade Armstrong urine color scale—plus the vitamins, foods and medical warning signs that can change urine color."
        tool={<UrineColorChecker />}
        related={
          <RelatedLinks
            hrefs={[
              '/guides/dehydration',
              '/guides/water-intake-pregnancy',
              '/guides/water-intake-guidelines',
            ]}
          />
        }
      >
        <h2>How the Armstrong urine color scale works</h2>
        <p>
          Researchers led by Lawrence Armstrong validated an 8-point urine color
          scale against laboratory measures of urine concentration (specific
          gravity and osmolality). For most healthy adults, shades{' '}
          <strong>1 to 3</strong> reflect adequate hydration, shades{' '}
          <strong>4 to 5</strong> suggest mild under-hydration, and shades{' '}
          <strong>6 to 8</strong> indicate concentrated urine that warrants
          steady rehydration.
        </p>
        <p>
          First-morning urine is naturally a shade or two darker because you
          have not drunk fluids overnight. A single dark sample after waking
          usually clears within a glass or two of water.
        </p>

        <h2>Urine color during pregnancy</h2>
        <p>
          Fluid volume expands significantly during pregnancy, and morning
          sickness can make staying hydrated harder. Remember that prenatal
          vitamins commonly tint urine bright yellow even when you are well
          hydrated. Review the{' '}
          <Link href="/guides/water-intake-pregnancy">
            pregnancy and breastfeeding water guidelines
          </Link>{' '}
          for NASEM targets, and contact your midwife or obstetrician if you
          cannot keep fluids down.
        </p>

        <h2>When urine color is not about hydration</h2>
        <ul>
          <li>
            <strong>Bright neon yellow:</strong> Usually riboflavin (vitamin B2)
            from multivitamins, energy drinks, or prenatal supplements.
          </li>
          <li>
            <strong>Pink or red:</strong> Can follow eating beets, rhubarb, or
            blackberries, but can also indicate blood in the urine—always
            discuss unexplained pink or red urine with a doctor.
          </li>
          <li>
            <strong>Orange or dark tea-brown:</strong> Certain medications (such
            as phenazopyridine or rifampin), severe dehydration, liver or bile
            duct issues, or muscle breakdown after extreme exercise.
          </li>
        </ul>
        <p>
          If you suspect dehydration, read our full guide on{' '}
          <Link href="/guides/dehydration">dehydration symptoms and rehydration</Link>,
          or estimate your daily target with the{' '}
          <Link href="/#calculator">water intake calculator</Link>.
        </p>

        <h2>Frequently asked questions</h2>
        {faqs.map((faq) => (
          <div key={faq.question}>
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </div>
        ))}

        <h2>Sources</h2>
        <ul>
          <li>
            Armstrong LE et al. (1994, 1998). Urinary indices of hydration
            status during exercise and daily living.{' '}
            <em>International Journal of Sport Nutrition</em>.
          </li>
          <li>
            <a href={MAYO_WATER_URL} {...linkProps}>
              Mayo Clinic, Water: How much should you drink every day?
            </a>{' '}
            Pale yellow or colorless urine alongside rare thirst as practical
            hydration cues.
          </li>
          <li>
            <a href={NATIONAL_ACADEMIES_WATER_URL} {...linkProps}>
              National Academies, Dietary Reference Intakes for Water
            </a>
            .
          </li>
        </ul>
        <p>
          Informational only, not medical advice. Consult a clinician if you
          have kidney, heart, liver, or urinary symptoms, or if you are on a
          fluid restriction.
        </p>
      </WaterToolLayout>
    </>
  )
}
