import { Children, isValidElement, type ReactNode } from 'react'

import { GuideContents } from './GuideContents'

export function GuideReading({ children }: { children: ReactNode }) {
  const sections = Children.toArray(children).flatMap((child) =>
    isValidElement<{ id: string; children: string }>(child) &&
    child.type === 'h2'
      ? [{ id: child.props.id, label: child.props.children }]
      : []
  )

  return (
    <div className="bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-5 pb-16 md:grid-cols-[24%_minmax(0,1fr)] md:gap-x-12 md:px-8 md:pt-12">
        <GuideContents sections={sections} />
        <div className="guide-copy min-w-0 max-w-2xl space-y-5 text-base leading-relaxed text-ink-2 md:text-lg md:leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  )
}
