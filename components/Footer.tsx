import Link from 'next/link'
import {
  ArrowsLeftRight,
  ArrowUpRight,
  Drop,
  Stack,
} from '@phosphor-icons/react/ssr'

import { DirectoryGroups } from '@/components/Directory'
import { DirectoryBadges } from '@/components/DirectoryBadges'

const footerLinks = [
  { name: 'ounces to liters', href: '/volume/us-fluid-ounce/liter' },
  { name: 'liters to ounces', href: '/volume/liter/us-fluid-ounce' },
  { name: 'gallons to liters', href: '/volume/us-liquid-gallon/liter' },
  { name: 'liters to gallons', href: '/volume/liter/us-liquid-gallon' },
  { name: 'cups to liters', href: '/volume/us-legal-cup/liter' },
  { name: 'liters to cups', href: '/volume/liter/us-legal-cup' },
  { name: 'ml to cups', href: '/volume/milliliter/us-legal-cup' },
  { name: 'cups to ml', href: '/volume/us-legal-cup/milliliter' },
  { name: 'ounces to ml', href: '/volume/us-fluid-ounce/milliliter' },
  { name: 'ml to ounces', href: '/volume/milliliter/us-fluid-ounce' },
  {
    name: 'gallons to ounces',
    href: '/volume/us-liquid-gallon/us-fluid-ounce',
  },
  {
    name: 'ounces to gallons',
    href: '/volume/us-fluid-ounce/us-liquid-gallon',
  },
  { name: 'gallons to cups', href: '/volume/us-liquid-gallon/us-legal-cup' },
  { name: 'cups to gallons', href: '/volume/us-legal-cup/us-liquid-gallon' },
  { name: 'ml to l', href: '/volume/milliliter/liter' },
  { name: 'l to ml', href: '/volume/liter/milliliter' },
]

type Project = {
  url: string
  name: string
  target: '_blank' | '_self'
}

const projects: Project[] = [
  {
    url: 'https://pfpresizer.com/?ref=wateraday.com',
    name: 'PFP Resizer',
    target: '_blank',
  },
  {
    url: 'https://termbreaks.com/?ref=wateraday.com',
    name: 'Term Breaks',
    target: '_blank',
  },
  {
    url: 'https://colormapper.xyz/?ref=wateraday.com',
    name: 'Color Mapper',
    target: '_blank',
  },
  {
    url: 'https://www.rgbtopantone.com/?ref=wateraday.com',
    name: 'RGB to Pantone',
    target: '_blank',
  },
  {
    url: 'https://www.randomnumberapp.com/?ref=wateraday.com',
    name: 'Random Number App',
    target: '_blank',
  },
  {
    url: 'https://www.clinicgeek.com/?ref=wateraday.com',
    name: 'Clinic Geek',
    target: '_blank',
  },
  {
    url: 'https://keywordgap.com/?ref=wateraday.com',
    name: 'Keyword Gap',
    target: '_blank',
  },
  {
    url: 'https://www.indieworldmap.com/?ref=wateraday.com',
    name: 'Indie World Map',
    target: '_blank',
  },
  {
    url: 'https://hiddengems.lol/?ref=wateraday.com',
    name: 'Hidden Gems',
    target: '_blank',
  },
  {
    url: 'https://www.whatismyscreensize.com/?ref=wateraday.com',
    name: 'What is my screen size?',
    target: '_blank',
  },
  {
    url: 'https://pixdazzle.com/?ref=wateraday.com',
    name: 'Pixdazzle',
    target: '_blank',
  },
  {
    url: 'https://www.mainan.fun/?ref=wateraday.com',
    name: 'Mainan',
    target: '_blank',
  },
  {
    url: 'https://sudokuunlimited.com/?ref=wateraday.com',
    name: 'Sudoku Unlimited',
    target: '_blank',
  },
]

export function Footer() {
  return (
    <footer className="bg-band text-foam">
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8">
        <div className="mb-8 flex flex-wrap items-center gap-5 border-b border-white/20 pb-6">
          <Link
            href="/"
            className="mr-auto flex items-center gap-2 font-heading text-lg font-bold"
          >
            <Drop weight="duotone" className="text-aqua" aria-hidden />
            Water a Day
          </Link>
          <Link href="/guides" className="hover:text-aqua">
            All guides
          </Link>
          <Link href="/about" className="hover:text-aqua">
            About us
          </Link>
        </div>
        <DirectoryGroups compact />
        <details className="mt-8 border-y border-white/20">
          <summary className="cursor-pointer py-5 font-semibold hover:text-aqua">
            <ArrowsLeftRight className="mx-2 inline" aria-hidden />
            Popular conversions
          </summary>
          <div className="grid grid-cols-2 gap-2 pb-6 md:grid-cols-4">
            {footerLinks.map(({ name, href }) => (
              <Link
                key={href}
                href={href}
                className="rounded-lg bg-white/5 p-3 text-sm hover:bg-white/10"
              >
                {name.replace(' to ', ' → ')}
              </Link>
            ))}
          </div>
        </details>
        <details className="border-b border-white/20">
          <summary className="cursor-pointer py-5 font-semibold hover:text-aqua">
            <Stack className="mx-2 inline" aria-hidden />
            Other projects
          </summary>
          <div className="grid gap-2 pb-6 sm:grid-cols-3">
            {projects.map(({ url, name, target }) => (
              <a
                key={url}
                href={url}
                target={target}
                rel="noopener noreferrer"
                className="py-2 text-sm hover:text-aqua"
              >
                {name} <ArrowUpRight className="inline" aria-hidden />
              </a>
            ))}
          </div>
        </details>
        <p className="mt-6 text-sm text-band-muted">
          © {new Date().getFullYear()} Water a Day · Built by{' '}
          <a
            href="https://www.yuurrific.com"
            className="text-ice underline underline-offset-4"
          >
            Yuyu
          </a>
        </p>
        <div className="mt-5">
          <DirectoryBadges />
        </div>
      </div>
    </footer>
  )
}
