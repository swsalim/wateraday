'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { MagnifyingGlass } from '@phosphor-icons/react/ssr'

import { categoryId, guides } from '@/config/guides'

const categories = [...new Set(guides.map((guide) => guide.category))]

export function GuideShelf({ cards }: { cards: Record<string, ReactNode> }) {
  const [category, setCategory] = useState('')
  const [query, setQuery] = useState('')
  useEffect(() => {
    function sync() {
      const selected = categories.find(
        (name) => categoryId(name) === location.hash.slice(1)
      )
      setCategory(selected ?? '')
      if (selected) document.getElementById('library')?.scrollIntoView()
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  const results = guides.filter(
    (guide) =>
      (!category || guide.category === category) &&
      `${guide.title} ${guide.intro} ${guide.category}`
        .toLowerCase()
        .includes(query.trim().toLowerCase())
  )
  return (
    <section
      id="library"
      className="mx-auto max-w-6xl scroll-mt-16 px-5 py-10 md:px-8 md:py-14"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-heading text-3xl font-bold md:text-4xl">
          Browse the library
        </h2>
        <label className="border-rule bg-paper flex w-full items-center gap-2 rounded-xl border px-4 focus-within:ring-2 focus-within:ring-teal-600 sm:w-72">
          <MagnifyingGlass aria-hidden size={20} />
          <input
            type="search"
            aria-label="Search guides"
            placeholder="Search guides"
            className="text-ink placeholder:text-ink-2 min-w-0 flex-1 bg-transparent py-3 outline-none placeholder:opacity-100"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </div>
      <nav aria-label="Guide categories" className="my-6 flex flex-wrap gap-2">
        {['', ...categories].map((name) => (
          <a
            key={name}
            href={name ? `#${categoryId(name)}` : '#library'}
            aria-current={category === name ? 'true' : undefined}
            className="border-rule rounded-full border px-4 py-3 text-sm font-semibold hover:border-teal-700 aria-[current=true]:border-teal-700 aria-[current=true]:bg-teal-700 aria-[current=true]:text-white"
          >
            {name || 'All guides'}
          </a>
        ))}
      </nav>
      <p className="text-ink-2 mb-5 text-sm" role="status">
        {results.length} {results.length === 1 ? 'guide' : 'guides'}
        {category ? ` in ${category}` : ''}
      </p>
      {results.length ? (
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {results.map(({ slug }) => (
            <div key={slug}>{cards[slug]}</div>
          ))}
        </div>
      ) : (
        <div className="bg-paper-2 rounded-2xl p-8">
          <p>No guides match your search in this collection.</p>
          <a
            href="#library"
            onClick={() => setQuery('')}
            className="mt-3 inline-block font-semibold underline underline-offset-4"
          >
            Show all guides
          </a>
        </div>
      )}
    </section>
  )
}
