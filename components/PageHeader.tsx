import React from 'react'
import type { Icon } from '@phosphor-icons/react'

import { cn } from '@/lib/utils'
import { Mark } from '@/components/Mark'

export function PageHeader({
  tag = 'h1',
  title,
  intro,
  icon,
  className,
}: {
  tag?: React.ElementType
  title: string
  intro?: string
  icon?: Icon
  className: string
}) {
  const Title = tag
  return (
    <header className={cn('w-full min-w-0 max-w-3xl', className)}>
      {icon ? <Mark icon={icon} size={40} className="mb-4" /> : null}
      <Title className="font-heading text-[2rem] font-bold leading-[1.08] tracking-[-0.03em] text-ink [overflow-wrap:anywhere] sm:text-[2.5rem] md:text-[3.25rem]">
        {title}
      </Title>
      {intro && (
        <p className="mt-4 max-w-prose text-lg font-normal text-ink-2 md:text-xl">
          {intro}
        </p>
      )}
    </header>
  )
}
