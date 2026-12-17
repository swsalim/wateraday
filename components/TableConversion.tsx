import Link from 'next/link'
import { ArrowRight } from '@phosphor-icons/react/ssr'

import { generateConversionData } from '@/lib/metrics'

export function TableConversion({ slug }: { slug: string }) {
  const tableData = generateConversionData(slug)

  return (
    <div className="not-prose min-w-0 border border-rule bg-foam dark:bg-surface">
      <p className="border-b border-rule px-4 py-3 font-heading text-base font-bold text-ink">
        {tableData.heading}
      </p>
      <ul className="m-0 list-none p-0">
        {tableData.data.map((data) => (
          <li key={data.slug} className="m-0 border-b border-rule/70 p-0 last:border-b-0">
            <Link
              href={`/volume/${tableData.slug}/${data.slug}`}
              className="group flex items-center justify-between gap-3 px-4 py-3 text-base text-ink no-underline hover:bg-ice focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus dark:hover:bg-paper-2"
              prefetch={false}
            >
              <span>{data.value}</span>
              <ArrowRight
                size={18}
                weight="duotone"
                className="shrink-0 text-ocean transition-transform duration-150 group-hover:translate-x-0.5 dark:text-aqua"
                aria-hidden
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
