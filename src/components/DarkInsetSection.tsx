import type { ReactNode } from 'react'
import { SectionBackdrop } from '@/components/SectionBackdrop'

type DarkInsetSectionProps = {
  id?: string
  src?: string
  objectPosition?: string
  className?: string
  contentClassName?: string
  children: ReactNode
}

/** Dark hero-backed inset band aligned to `.section-shell` margins. */
export function DarkInsetSection({
  id,
  src,
  objectPosition,
  className = '',
  contentClassName = 'px-6 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24',
  children,
}: DarkInsetSectionProps) {
  return (
    <section
      id={id}
      className={`bg-white [scroll-margin-top:92px] ${className}`.trim()}
    >
      <div className="section-shell py-6 sm:py-8 lg:py-10">
        <div className="relative isolate overflow-hidden rounded-[10px] bg-charcoal text-white">
          <SectionBackdrop tone="dark" src={src} objectPosition={objectPosition} />
          <div className={`relative ${contentClassName}`}>{children}</div>
        </div>
      </div>
    </section>
  )
}
