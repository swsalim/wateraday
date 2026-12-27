import { generateConversionRange, getMetricFromSlug } from '@/lib/metrics'
import { cn } from '@/lib/utils'
import type { Metric } from '@/types'

type ConversionRow = { count: number; toValue: string }

function ConversionPairTable({
  rows,
  originalMetric,
  targetMetric,
  labelledBy,
}: {
  rows: ConversionRow[]
  originalMetric: Metric
  targetMetric: Metric
  labelledBy?: string
}) {
  return (
    <table
      className="w-full border-collapse text-left"
      aria-labelledby={labelledBy}
    >
      <thead>
        <tr className="border-b border-rule">
          <th
            scope="col"
            className="w-[46%] px-4 py-3 align-bottom sm:px-5"
          >
            <span className="block font-heading text-sm font-bold leading-snug text-ink sm:text-base">
              {originalMetric.plural}
            </span>
            <span className="mt-0.5 block font-measure text-xs font-normal text-ink-3 sm:text-sm">
              {originalMetric.symbol}
            </span>
          </th>
          <th scope="col" className="px-4 py-3 align-bottom sm:px-5">
            <span className="block font-heading text-sm font-bold leading-snug text-ink sm:text-base">
              {targetMetric.plural}
            </span>
            <span className="mt-0.5 block font-measure text-xs font-normal text-deep sm:text-sm">
              {targetMetric.symbol}
            </span>
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => {
          const landmark = row.count % 10 === 0

          return (
            <tr
              key={row.count}
              className={cn(
                'border-b border-rule/70 last:border-b-0 hover:bg-paper-3',
                landmark && 'bg-paper-3'
              )}
            >
              <th
                scope="row"
                className={cn(
                  'px-4 py-2.5 text-left font-measure text-base tabular-nums text-ink sm:px-5',
                  landmark ? 'font-bold' : 'font-normal'
                )}
              >
                <span className="sr-only">
                  {row.count}{' '}
                  {row.count === 1 ? originalMetric.name : originalMetric.plural}
                </span>
                <span aria-hidden>{row.count}</span>
              </th>
              <td
                className={cn(
                  'px-4 py-2.5 font-measure text-base tabular-nums text-deep sm:px-5',
                  landmark ? 'font-bold' : 'font-normal'
                )}
              >
                <span className="sr-only">
                  {row.toValue} {targetMetric.plural}
                </span>
                <span aria-hidden>{row.toValue}</span>
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

export function TableConversionRange({
  originalSlug,
  targetSlug,
}: {
  originalSlug: string
  targetSlug: string
}) {
  const rows = generateConversionRange(originalSlug, targetSlug)
  const originalMetric = getMetricFromSlug(originalSlug)
  const targetMetric = getMetricFromSlug(targetSlug)

  if (!originalMetric || !targetMetric) return null

  const midpoint = Math.ceil(rows.length / 2)
  const firstHalf = rows.slice(0, midpoint)
  const secondHalf = rows.slice(midpoint)
  const captionId = `conversion-range-${originalSlug}-${targetSlug}`

  return (
    <div className="not-prose overflow-hidden rounded-2xl border border-rule bg-paper-2">
      <p
        id={captionId}
        className="border-b border-rule px-4 py-3 text-sm text-ink-2 sm:px-5"
      >
        {originalMetric.plural} to {targetMetric.plural}, 1 through {rows.length}
      </p>

      <div className="md:hidden">
        <ConversionPairTable
          rows={rows}
          originalMetric={originalMetric}
          targetMetric={targetMetric}
          labelledBy={captionId}
        />
      </div>

      <div className="hidden md:grid md:grid-cols-2 md:divide-x md:divide-rule">
        <ConversionPairTable
          rows={firstHalf}
          originalMetric={originalMetric}
          targetMetric={targetMetric}
          labelledBy={captionId}
        />
        <ConversionPairTable
          rows={secondHalf}
          originalMetric={originalMetric}
          targetMetric={targetMetric}
          labelledBy={captionId}
        />
      </div>
    </div>
  )
}
