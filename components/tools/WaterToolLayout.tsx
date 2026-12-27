import { useId, type ReactNode } from 'react'
import Link from 'next/link'

import { Prose } from '@/components/Prose'

export function WaterToolLayout({
  title,
  intro,
  breadcrumb,
  tool,
  children,
  related,
}: {
  title: string
  intro: string
  breadcrumb: string
  tool: ReactNode
  children: ReactNode
  related: ReactNode
}) {
  return (
    <>
      <div className="bg-ice dark:bg-paper-2">
        <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:py-12">
          <nav
            aria-label="Breadcrumb"
            className="text-ink-3 flex gap-2 text-sm font-semibold"
          >
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span aria-hidden>/</span> Tools <span aria-hidden>/</span>
            <span
              aria-current="page"
              className="text-[#087773] dark:text-[#74ede1]"
            >
              {breadcrumb}
            </span>
          </nav>
          <header className="mb-8 mt-5 grid items-end gap-4 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
            <h1 className="font-heading text-ink text-balance text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="text-ink-2 max-w-xl leading-relaxed sm:text-lg">
              {intro}
            </p>
          </header>
          {tool}
        </div>
      </div>
      <div className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 lg:py-16">
        <Prose className="prose-h2:font-heading prose-h2:text-3xl prose-h2:font-bold prose-h2:text-ink prose-h3:text-ink prose-p:text-ink-2 prose-a:text-[#087773] prose-strong:text-ink prose-table:tabular-nums prose-th:text-ink prose-td:text-ink-2 sm:prose-h2:text-4xl dark:prose-a:text-[#74ede1] [&_caption]:text-ink-3 [&_tr]:border-rule [&_caption]:pb-4 [&_caption]:text-left">
          {children}
        </Prose>
        <div className="mt-12">{related}</div>
      </div>
    </>
  )
}

export const presetStyle =
  'cursor-pointer rounded-xl border border-rule bg-surface px-2 py-2 text-center text-sm font-bold text-ink transition-colors hover:border-[#0a948c] aria-pressed:border-[#087773] aria-pressed:bg-[#087773] aria-pressed:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus'

export function WaterPanel({
  children,
  result,
  note,
}: {
  children: ReactNode
  result: ReactNode
  note: ReactNode
}) {
  return (
    <div className="grid items-center gap-7 lg:grid-cols-[1.1fr_1fr] lg:gap-x-12">
      <div className="border-rule bg-surface min-w-0 space-y-5 rounded-3xl border p-5 shadow-sm sm:p-7">
        {children}
      </div>
      <div
        role="status"
        aria-atomic="true"
        className="min-w-0 text-center tabular-nums"
      >
        {result}
      </div>
      <p className="text-ink-2 text-sm leading-relaxed lg:col-span-2 [&_a]:font-bold [&_a]:underline [&_a]:underline-offset-4">
        {note}
      </p>
    </div>
  )
}

export function WaterIllustration({
  count,
  bottle = false,
}: {
  count: number
  bottle?: boolean
}) {
  const id = useId()
  const shape = bottle
    ? 'M24 23H54V35C54 46 69 46 69 62V145Q69 157 57 157H21Q9 157 9 145V62C9 46 24 46 24 35Z'
    : 'M3 31Q39 20 75 31L66 146Q65 158 39 158T12 146Z'
  const columns = bottle ? 6 : 8
  const scale = Math.max(1, Math.ceil(count / (columns * 2)))
  const total = Math.max(1, Math.ceil(count / scale))
  const rows = Math.ceil(total / columns)
  const width = Math.max(300, Math.min(total, columns) * 83 + 12)
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${width} ${rows * 175 + (scale > 1 ? 36 : 0)}`}
      className="mx-auto my-4 h-40 w-full sm:h-52 lg:h-56"
    >
      <defs>
        <linearGradient id={`${id}-water`} x2="0" y2="1">
          <stop stopColor="#79ede2" />
          <stop offset="1" stopColor="#00a9b8" />
        </linearGradient>
        <linearGradient id={`${id}-glass`}>
          <stop stopColor="#168b9d" stopOpacity=".3" />
          <stop offset=".18" stopColor="white" stopOpacity=".55" />
          <stop offset=".4" stopColor="white" stopOpacity=".08" />
          <stop offset=".85" stopColor="white" stopOpacity=".25" />
          <stop offset="1" stopColor="#138394" stopOpacity=".3" />
        </linearGradient>
        <clipPath id={`${id}-clip`}>
          <path d={shape} />
        </clipPath>
      </defs>
      {scale > 1 && (
        <text
          x="50%"
          y={rows * 175 + 26}
          textAnchor="middle"
          fontSize="24"
          className="fill-current"
        >
          Each icon = {scale} {bottle ? 'bottles' : 'cups'}
        </text>
      )}
      {Array.from({ length: total }, (_, index) => {
        const row = Math.floor(index / columns)
        const x =
          (width - Math.min(columns, total - row * columns) * 83) / 2 +
          (index % columns) * 83
        const fraction = Math.min(1, count / scale - index)
        const level = 157 - fraction * (bottle ? 104 : 115)
        return (
          <g key={index} transform={`translate(${x + 2} ${row * 175})`}>
            <ellipse
              cx="39"
              cy="160"
              rx="38"
              ry="5"
              fill="#26c5b6"
              opacity=".23"
            />
            <g clipPath={`url(#${id}-clip)`}>
              <path d={shape} fill="white" opacity=".22" />
              {fraction > 0 && (
                <g transform={`translate(0 ${level})`}>
                  <rect width="78" height="125" fill={`url(#${id}-water)`} />
                  <ellipse
                    cx="39"
                    rx="37"
                    ry="4"
                    fill="#b0fff5"
                    stroke="#29c4bb"
                  />
                  <path
                    d="M29 19a2 2 0 1 0 .1 0M33 11a1 1 0 1 0 .1 0M51 66a3 3 0 1 0 .1 0"
                    fill="white"
                    opacity=".6"
                  />
                </g>
              )}
              <path d={shape} fill={`url(#${id}-glass)`} />
              <path
                d={
                  bottle
                    ? 'M25 50Q16 54 16 66V140M61 67V141'
                    : 'M10 36L19 144M67 39L59 144'
                }
                stroke="white"
                strokeWidth="3"
                opacity=".7"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M45 78h24M54 92h15M45 106h24M54 120h15"
                stroke="white"
                strokeWidth="2"
                opacity=".8"
              />
            </g>
            <path d={shape} fill="none" stroke="#54b9bc" strokeWidth="1.5" />
            {bottle ? (
              <>
                <rect
                  x="20"
                  y="7"
                  width="38"
                  height="19"
                  rx="5"
                  fill="#104569"
                />
                <path
                  d="M25 11v10m5-10v10m5-10v10m5-10v10m5-10v10m5-10v10"
                  stroke="#79c8d0"
                />
                <path d="M21 30h36" stroke="#029c99" strokeWidth="4" />
              </>
            ) : (
              <ellipse
                cx="39"
                cy="31"
                rx="36"
                ry="6"
                stroke="white"
                strokeWidth="2"
                fill="none"
              />
            )}
          </g>
        )
      })}
    </svg>
  )
}
