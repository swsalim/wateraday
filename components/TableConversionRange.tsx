import { generateConversionRange, getMetricFromSlug } from '@/lib/metrics'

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

  return (
    <div className="not-prose w-full">
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">
          {originalMetric.plural} to {targetMetric.plural}, 1 through {rows.length}
        </caption>
        <thead>
          <tr className="border-b border-foam/30">
            <th
              scope="col"
              className="w-1/2 py-3 pr-6 font-heading text-base font-bold text-foam"
            >
              {originalMetric.plural}
              <span className="ml-2 font-measure text-sm font-normal text-band-muted">
                {originalMetric.symbol}
              </span>
            </th>
            <th
              scope="col"
              className="w-1/2 py-3 pl-6 text-right font-heading text-base font-bold text-foam"
            >
              <span className="mr-2 font-measure text-sm font-normal text-aqua">
                {targetMetric.symbol}
              </span>
              {targetMetric.plural}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.count} className="border-b border-foam/10 last:border-b-0">
              <th
                scope="row"
                className="py-2.5 pr-6 text-left font-measure text-base font-normal tabular-nums text-foam"
              >
                <span className="sr-only">
                  {row.count}{' '}
                  {row.count === 1 ? originalMetric.name : originalMetric.plural}
                </span>
                <span aria-hidden>{row.count}</span>
              </th>
              <td className="py-2.5 pl-6 text-right font-measure text-base tabular-nums text-aqua">
                <span className="sr-only">
                  {row.toValue} {targetMetric.plural}
                </span>
                <span aria-hidden>{row.toValue}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
