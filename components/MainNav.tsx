'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Drop, List, X } from '@phosphor-icons/react/ssr'

import type { MainNavItem } from 'types'

import { ThemeToggle } from './ThemeToggle'

export function MainNav({ items = [] }: { items?: MainNavItem[] }) {
  const pathname = usePathname()
  const menu = useRef<HTMLDivElement>(null)
  const active =
    pathname === '/'
      ? '/#calculator'
      : pathname === '/about'
        ? pathname
        : /calculator|converter|^\/volume\/|oz-to-liters|urine-color|by-weight/.test(
              pathname
            )
          ? '/#tools'
          : '/guides'
  const primary = [
    { title: 'Calculator', href: '/#calculator' },
    { title: 'Tools', href: '/#tools' },
    { title: 'Guides', href: '/guides' },
    { title: 'About', href: '/about' },
  ]
  return (
    <nav
      aria-label="Global"
      className="mx-auto flex h-16 max-w-7xl items-center gap-3"
    >
      <Link
        href="/"
        className="mr-auto flex items-center gap-2 font-heading text-xl font-semibold tracking-tight"
      >
        <Drop
          size={28}
          weight="duotone"
          aria-hidden
          className="text-teal-700 dark:text-aqua"
        />
        Water a Day
      </Link>
      <div className="hidden h-full gap-7 md:flex">
        {primary.map(({ href, title }) => (
          <Link
            key={href}
            href={href}
            aria-current={active === href ? 'location' : undefined}
            className="hover:text-teal-700 aria-current:border-current flex items-center border-b-2 border-transparent text-sm font-semibold dark:hover:text-aqua"
          >
            {title}
          </Link>
        ))}
      </div>
      <ThemeToggle />
      <button
        type="button"
        aria-label="Open navigation"
        popoverTarget="site-menu"
        className="grid size-11 place-items-center rounded-xl bg-paper-2 md:hidden"
      >
        <List size={24} />
      </button>
      <div
        popover="auto"
        id="site-menu"
        ref={menu}
        className="site-menu fixed inset-x-0 top-0 m-0 max-h-dvh w-full max-w-none overflow-y-auto bg-surface px-5 pb-6 text-ink shadow-xl"
      >
        <div className="flex h-16 items-center justify-between">
          <span className="font-heading text-xl font-semibold">
            Water a Day
          </span>
          <button
            type="button"
            aria-label="Close navigation"
            popoverTarget="site-menu"
            className="grid size-11 place-items-center"
          >
            <X size={24} />
          </button>
        </div>
        {[primary, items.filter((item) => item.href !== '/#calculator')].map(
          (links, index) => (
            <div key={index}>
              {index === 1 && (
                <p className="text-teal-700 mb-2 mt-6 text-xs font-bold uppercase tracking-widest dark:text-aqua">
                  Quick links
                </p>
              )}
              {links.map(({ title, href }) => (
                <Link
                  href={href}
                  key={href}
                  onClick={() => menu.current?.hidePopover()}
                  className="group flex items-center justify-between border-t border-rule py-3 font-heading text-lg"
                >
                  {title}
                  <ArrowUpRight className="link-arrow" aria-hidden />
                </Link>
              ))}
            </div>
          )
        )}
      </div>
    </nav>
  )
}
