function BodyWaterDial() {
  return (
    <svg
      viewBox="-150 -150 300 300"
      aria-hidden="true"
      className="mx-auto w-full max-w-60 text-aqua md:max-w-80"
      fill="none"
      stroke="currentColor"
    >
      <circle r="116" strokeWidth="16" opacity=".13" />
      <circle
        r="116"
        strokeWidth="16"
        pathLength="100"
        strokeDasharray="60 40"
        transform="rotate(-90)"
      />
      {Array.from({ length: 50 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${(i * 360) / 50})`}
          d={i % 5 === 0 ? 'M0 -132v-13' : 'M0 -132v-5'}
          opacity={i <= 30 ? 1 : 0.35}
        />
      ))}
      <text
        y="19"
        textAnchor="middle"
        fontSize="84"
        stroke="none"
        className="fill-foam font-heading font-bold tracking-tight"
      >
        60%
      </text>
      <g strokeWidth="2" strokeLinecap="round">
        <path d="M-56 46q14 -10 28 0t28 0t28 0t28 0" />
        <path d="M-56 57q14 -10 28 0t28 0t28 0t28 0" opacity=".55" />
        <path d="M-56 68q14 -10 28 0t28 0t28 0t28 0" opacity=".25" />
      </g>
    </svg>
  )
}

export function BodyWaterStory() {
  return (
    <section
      className="relative bg-band text-band-ink"
      aria-labelledby="body-water-heading"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 md:grid-cols-2 md:px-8 md:py-16">
        <BodyWaterDial />
        <div className="max-w-md">
          <p className="text-xs font-semibold tracking-widest text-aqua uppercase">
            Body composition
          </p>
          <h2
            id="body-water-heading"
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-foam md:text-4xl"
          >
            Your body is mostly water
          </h2>
          <p className="mt-4 text-lg leading-relaxed">
            Water accounts for about 60% of an adult’s body weight. In the
            brain and heart, that share rises to about{' '}
            <strong className="text-aqua">73%</strong>.
          </p>
          <p className="mt-3 leading-relaxed text-band-muted">
            Muscle contains more water than fat, so the percentage varies with
            body composition as well as age and sex.
          </p>
        </div>
      </div>
    </section>
  )
}
