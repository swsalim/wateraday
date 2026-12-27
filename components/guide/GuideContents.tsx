'use client'

import { useEffect, useState } from 'react'
import {
  BookOpen,
  CaretDown,
  CheckCircle,
  Drop,
  Flask,
  PintGlass,
  Question,
  User,
} from '@phosphor-icons/react/ssr'

const icons = [Drop, CheckCircle, Flask, User, PintGlass, Question, BookOpen]

export function GuideContents({
  sections,
}: {
  sections: readonly { id: string; label: string }[]
}) {
  const [active, setActive] = useState(sections[0].id)

  useEffect(() => {
    const headings = sections.map(({ id }) => document.getElementById(id))
    function update() {
      const offset = headings[0]
        ? parseFloat(getComputedStyle(headings[0]).scrollMarginTop)
        : 0
      let current = sections[0].id
      for (const heading of headings) {
        if (heading && heading.getBoundingClientRect().top <= offset + 2)
          current = heading.id
      }
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [sections])

  return (
    <nav
      aria-label="On this page"
      className="sticky top-[65px] z-10 min-w-0 self-start border-b border-rule bg-surface md:top-24 md:max-h-[calc(100dvh-7rem)] md:overflow-y-auto md:border-0"
    >
      <label className="relative flex h-12 items-center gap-3 md:hidden">
        <span className="shrink-0 text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-aqua">
          On this page
        </span>
        <select
          className="h-full w-0 min-w-0 flex-1 appearance-none truncate bg-surface pr-5 text-sm font-semibold text-ink"
          value={active}
          onChange={(event) => {
            const id = event.target.value
            if (location.hash === `#${id}`)
              document.getElementById(id)?.scrollIntoView()
            else location.hash = id
          }}
        >
          {sections.map(({ id, label }) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
        <CaretDown
          aria-hidden
          className="pointer-events-none absolute right-0"
        />
      </label>
      <div className="hidden md:block">
        <p className="border-b border-rule pb-1.5 text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-aqua">
          On this page
        </p>
        <ul className="mt-2 text-xs xl:text-sm">
          {sections.map(({ id, label }, index) => {
            const Icon = icons[index] ?? BookOpen
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  className="flex items-center gap-2.5 py-1 text-ink-2 hover:text-accent aria-[current=location]:font-bold aria-[current=location]:text-ink"
                >
                  <span
                    aria-hidden
                    className="grid size-4 shrink-0 place-items-center"
                  >
                    {active === id ? (
                      <span className="size-2 rounded-full bg-accent" />
                    ) : (
                      <Icon size={14} />
                    )}
                  </span>
                  {label}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
