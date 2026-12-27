import type { Metadata } from 'next'
import Link from 'next/link'

import { siteConfig } from '@/config/site'
import { absoluteUrl } from '@/lib/utils'
import { GuideReading } from '@/components/guide/GuideReading'
import FaqJsonLd from '@/components/StructuredData/FaqJsonLd'

const PATH = '/guides/water-intake-for-weight-loss'
const title = 'How Much Water to Drink to Lose Weight | Water a Day'
const description =
  'What randomized trials actually show about drinking water for weight loss: pre-meal water satiety, swapping sugary drinks, and realistic daily targets.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl(PATH) },
  openGraph: {
    title,
    description,
    url: absoluteUrl(PATH),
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
    question: 'Does drinking more water directly burn body fat?',
    answer:
      'No. Plain water has zero calories and does not directly burn fat on its own. Where clinical trials show a modest benefit is through two practical mechanisms: drinking ~500 mL of water 30 minutes before meals can help some adults feel fuller and eat slightly less, and replacing sugary beverages with water removes liquid calories.',
  },
  {
    question: 'How much water before a meal was used in weight-loss studies?',
    answer:
      'Randomized trials such as Dennis et al. (Obesity, 2010) and Parretti et al. (Obesity, 2015) tested 500 mL (about 16.9 fl oz or two 8-oz glasses) of plain water roughly 30 minutes before main meals alongside a calorie-controlled diet.',
  },
  {
    question: 'How much total water should I drink a day while losing weight?',
    answer:
      'Start with a healthy individualized baseline for your body weight and activity level—not an extreme gallon challenge. Use our daily water intake calculator or water-by-weight chart, and avoid forcing excessive water past thirst.',
  },
  {
    question: 'Can drinking too much water hurt weight-loss efforts or health?',
    answer:
      'Yes. Chugging excessive water does not speed up fat loss and can disrupt sleep or, in extreme cases, dilute blood sodium (hyponatremia). Steady hydration aligned with thirst and pale yellow urine is safer and more sustainable.',
  },
] as const

export default function GuideBody() {
  return (
    <GuideReading>
      <FaqJsonLd faqs={faqs} />

      <h2 id="what-randomized-trials-actually-found">
        What randomized trials actually found
      </h2>
      <p>
        Claims that drinking huge amounts of water dramatically boosts
        metabolism are overstated. What clinical evidence does support is far
        simpler and more practical:
      </p>
      <ul>
        <li>
          <strong>Pre-meal water &amp; satiety:</strong> In a 12-week randomized
          trial of middle-aged and older adults on a hypocaloric diet (Dennis et
          al., <em>Obesity</em>, 2010), participants who drank{' '}
          <strong>500 mL (16.9 fl oz)</strong> of water 30 minutes before each
          main meal lost about 2 kg more on average than the diet-only group. A
          2015 UK primary-care trial (Parretti et al., <em>Obesity</em>)
          similarly found modest extra weight loss (~1.3 kg over 12 weeks) when
          adults preloaded 500 mL of water before meals.
        </li>
        <li>
          <strong>Replacing calorie-containing drinks:</strong> Swapping soda,
          sweetened coffee drinks, juice, or alcohol for plain or sparkling
          water cuts daily energy intake without shrinking meal portions—an
          effect highlighted in NIH/NIDDK weight-management guidance.
        </li>
      </ul>

      <h2 id="a-sensible-daily-water-target-during-weight-loss">
        A sensible daily water target during weight loss
      </h2>
      <p>
        You do not need an extreme daily target to get those benefits. Start
        with a realistic baseline for your current size and activity level:
      </p>
      <ol>
        <li>
          Estimate your personal baseline on the{' '}
          <Link href="/#calculator">daily water intake calculator</Link> or{' '}
          <Link href="/water-intake-by-weight">
            water intake by weight calculator
          </Link>
          .
        </li>
        <li>
          Try drinking one glass (250–500 mL / 8–16 oz) of water about 20–30
          minutes before main meals if it feels comfortable.
        </li>
        <li>
          Use the{' '}
          <Link href="/water-bottle-calculator">water bottle calculator</Link>{' '}
          to spread intake steadily across the day instead of chugging late at
          night.
        </li>
      </ol>

      <h2 id="what-water-cannot-do">What water cannot do</h2>
      <p>
        Water does not replace an overall energy deficit, adequate protein and
        fiber, sleep, or physical activity. Pushing far past thirst—such as
        forcing a gallon when your body does not need it—adds bathroom trips
        without accelerating fat loss. See{' '}
        <Link href="/guides/gallon-of-water-a-day">
          whether a gallon of water a day is safe
        </Link>{' '}
        for upper-limit context.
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
          Dennis EA et al. Water consumption increases weight loss during a
          hypocaloric diet intervention in middle-aged and older adults.{' '}
          <em>Obesity</em> (2010).
        </li>
        <li>
          Parretti HM et al. Efficacy of water preloading before main meals as a
          strategy for weight loss in primary care patients with obesity: RCT.{' '}
          <em>Obesity</em> (2015).
        </li>
        <li>
          National Institute of Diabetes and Digestive and Kidney Diseases
          (NIH/NIDDK), Choosing Healthy Drinks &amp; Weight Management guidance.
        </li>
      </ul>
      <p>
        Last reviewed 27 December 2026. Informational only, not medical
        advice—consult a clinician if you have kidney, heart, or
        fluid-restriction conditions.
      </p>
    </GuideReading>
  )
}
