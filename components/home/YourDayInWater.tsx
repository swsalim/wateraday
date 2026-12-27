const MOMENTS = [
  { time: '07:30', label: 'Morning', ml: 300 },
  { time: '10:30', label: 'Mid-morning', ml: 350 },
  { time: '13:00', label: 'Lunch', ml: 450 },
  { time: '16:00', label: 'Afternoon', ml: 350 },
  { time: '19:00', label: 'Dinner', ml: 450 },
  { time: '21:30', label: 'Evening', ml: 250 },
]

const TOTAL = MOMENTS.reduce((sum, m) => sum + m.ml, 0)
const MAX_ML = Math.max(...MOMENTS.map((m) => m.ml))

export function YourDayInWater() {
  return (
    <section
      className="relative bg-ice dark:bg-paper-2"
      aria-labelledby="day-in-water-heading"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-3 lg:gap-12">
        <div>
          <p className="text-xs font-semibold tracking-widest text-teal-700 uppercase dark:text-aqua">
            Sample schedule
          </p>
          <h2
            id="day-in-water-heading"
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl"
          >
            Your day in water
          </h2>
          <p className="mt-4 max-w-lg leading-relaxed text-ink-2">
            These six drinks add up to{' '}
            <strong className="text-ink">{TOTAL / 1000} L</strong>. This is an
            example, not a daily target. Adjust the amounts to your thirst,
            activity and climate.
          </p>
        </div>
        <ol
          aria-label="Water per drink"
          className="grid gap-4 sm:grid-cols-6 sm:gap-2 lg:col-span-2"
        >
          {MOMENTS.map(({ time, label, ml }) => (
            <li
              key={time}
              className="flex items-center gap-3 sm:flex-col sm:gap-2"
            >
              <div className="w-24 shrink-0 sm:order-last sm:w-full sm:text-center">
                <time
                  dateTime={time}
                  className="font-measure text-sm tabular-nums text-ink"
                >
                  {time}
                </time>
                <span className="block text-sm text-ink-2">{label}</span>
              </div>
              <div
                aria-hidden="true"
                className="flex h-3 flex-1 overflow-hidden rounded-full bg-rule/60 sm:h-36 sm:w-10 sm:flex-none sm:items-end sm:rounded-lg"
              >
                <div
                  style={{ width: `${(ml / MAX_ML) * 100}%` }}
                  className="h-full rounded-full bg-teal-700 dark:bg-aqua sm:hidden"
                />
                <div
                  style={{ height: `${(ml / MAX_ML) * 100}%` }}
                  className="hidden w-full rounded-t-lg bg-linear-to-t from-ocean to-teal-600 sm:block dark:to-aqua"
                />
              </div>
              <span className="w-16 text-right font-heading text-lg font-bold tabular-nums text-ink sm:order-first sm:text-center">
                {ml} <span className="text-sm font-normal text-ink-2">ml</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
