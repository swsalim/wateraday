import JsonLd from './JsonLd'

export type FaqItem = {
  question: string
  answer: string
}

export default function FaqJsonLd({ faqs }: { faqs: readonly FaqItem[] }) {
  return (
    <JsonLd id="faq-jsonld">
      {{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      }}
    </JsonLd>
  )
}
