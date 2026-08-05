import Image from 'next/image'
import { HERO_BACKDROP_OPACITY, HERO_IMAGES } from '@/lib/site'

type SectionBackdropProps = {
  /** Dark charcoal overlay strength for light copy on dark sections */
  tone?: 'dark' | 'light'
  /** Background image path under /public */
  src?: string
  /** Tailwind object-position utility for focal point */
  objectPosition?: string
}

/** Reuses hero art as a constrained section background. */
export function SectionBackdrop({
  tone = 'dark',
  src = HERO_IMAGES.platform,
  objectPosition = 'object-[center_72%]',
}: SectionBackdropProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <Image
        src={src}
        alt=""
        fill
        className={`object-cover ${objectPosition}`}
        style={{ opacity: HERO_BACKDROP_OPACITY.section }}
        sizes="100vw"
      />
      {tone === 'dark' ? (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,20,20,0.84)_0%,rgba(20,20,20,0.74)_50%,rgba(20,20,20,0.66)_100%)]" />
          <div className="absolute inset-0 bg-black/14" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(226,39,38,0.14),transparent_32%)]" />
        </>
      ) : (
        <div className="absolute inset-0 bg-white/88" />
      )}
    </div>
  )
}
