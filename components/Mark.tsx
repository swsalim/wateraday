import type { Icon } from '@phosphor-icons/react'

import { cn } from '@/lib/utils'

/** Content marks use Phosphor duotone. Tiny chrome (carets, checks) stays bold. */
export function Mark({
  icon: IconComp,
  size = 28,
  className,
}: {
  icon: Icon
  size?: number
  className?: string
}) {
  return (
    <IconComp
      weight="duotone"
      size={size}
      aria-hidden
      className={cn('shrink-0 text-ocean dark:text-aqua', className)}
    />
  )
}
