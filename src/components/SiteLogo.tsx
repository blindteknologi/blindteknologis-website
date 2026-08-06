import Image from 'next/image'
import { LOGO, SITE_NAME } from '@/lib/site'

type SiteLogoProps = {
  priority?: boolean
  className?: string
}

export function SiteLogo({
  priority = false,
  className = 'h-[52px] w-auto sm:h-[58px] lg:h-[64px]',
}: SiteLogoProps) {
  return (
    <Image
      src={LOGO.src}
      alt={SITE_NAME}
      width={LOGO.width}
      height={LOGO.height}
      priority={priority}
      className={className}
    />
  )
}
