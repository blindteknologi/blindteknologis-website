import type { Metadata } from 'next'

export const SITE_NAME = 'Blind Teknologis'
export const SITE_URL = 'https://blindteknologis.com'

/** Official transparent logo — black/red, for light backgrounds */
export const LOGO = {
  src: '/logo.png',
  width: 934,
  height: 264,
} as const

/** Square brand mark derived from the logo eye icon */
export const BRAND_MARK = {
  src: '/favicon.png',
  width: 512,
  height: 512,
} as const

export const APPLE_TOUCH_ICON = {
  src: '/apple-touch-icon.png',
  width: 180,
  height: 180,
} as const
export const DEFAULT_DESCRIPTION =
  'Blind Teknologis builds TekBox — a knowledge platform in active development for automotive service operations. TekBox sits on top of shop management systems like Tekmetric to deliver provenance-backed vehicle intelligence and honest data-gap handling.'

export const NAV_ITEMS = [
  { label: 'Home', homeHref: '#top', pageHref: '/' },
  { label: 'About', homeHref: '#about', pageHref: '/about/' },
  { label: 'Products', homeHref: '#products', pageHref: '/products/' },
  { label: 'Integrations', homeHref: '#integrations', pageHref: '/integrations/' },
  { label: 'Contact', homeHref: '#contact', pageHref: '/contact/' },
] as const

export const CONTACT_EMAILS = {
  general: 'info@blindteknologis.com',
  sales: 'sales@blindteknologis.com',
  api: 'api@blindteknologis.com',
  support: 'support@blindteknologis.com',
  privacy: 'privacy@blindteknologis.com',
} as const

/** Hero / section backdrop art — one image per dark inset band + inner pages + OG */
export const HERO_IMAGES = {
  home: '/images/hero-visual.png',
  platform: '/images/hero-platform.png',
  products: '/images/hero-page.png',
  contact: '/images/hero-contact.png',
  page: '/images/hero-page.png',
  og: '/images/hero-og.png',
} as const

/** Shared hero backdrop visibility tuning */
export const HERO_BACKDROP_OPACITY = {
  home: 0.65,
  section: 0.58,
  page: 0.55,
} as const

export const HERO_BULLETS = [
  'Designed to surface missed opportunities and help recover more approved work.',
  'Built to give advisors back time by reducing manual write-up and follow-up steps.',
  'Aims to improve consistency across inspections, recommendations, and delivery.',
  'Focused on clearer customer communication without adding more paperwork.',
] as const

export const FEATURE_STRIP = [
  {
    title: 'Save Hours Daily',
    description:
      'Designed to reduce repetitive documentation and manual lookups so advisors can spend more time with customers.',
  },
  {
    title: 'Improve Accuracy',
    description:
      'Built to bring the right vehicle and service context forward before details are missed or rework begins.',
  },
  {
    title: 'Deliver Better Experiences',
    description:
      'Aims to make repair recommendations easier to explain, approve, and trust — with provenance on every fact.',
  },
  {
    title: 'Increase Profitability',
    description:
      'Focused on recovering missed revenue opportunities while building a more consistent service process.',
  },
] as const

/** Company-level engineering principles — homepage altitude. Feature-by-feature detail lives on /products/. */
export const ENGINEERING_PRINCIPLES = [
  {
    title: 'Provenance on Every Fact',
    description:
      'Every data point we surface is tracked back to its source — nothing is guessed or presented as more certain than it is.',
    href: '/about/',
  },
  {
    title: 'Honest About Unknowns',
    description:
      'When something isn\u2019t verified, we say so. We fail closed instead of inventing automotive certainty.',
    href: '/about/',
    highlight: true,
  },
  {
    title: 'Built to Sit Alongside',
    description:
      'Our software integrates with the shop systems you already run — starting with Tekmetric — instead of replacing them.',
    href: '/integrations/',
  },
  {
    title: 'Engineered for Production',
    description:
      'Structured QA, CI, and review processes stand behind every release. We build software, not demos.',
    href: '/about/',
  },
] as const

/** Real TekBox features verified in product codebase — public Products page source of truth. */
export const TEKBOX_FEATURES = [
  {
    title: 'VIN Decoding & Vehicle Identification',
    description:
      'Normalize a VIN into year, make, model, engine, and related identity fields using deterministic decode paths.',
  },
  {
    title: 'Vehicle Capability Enrichment',
    description:
      'Surface mechanical and capability signals across major vehicle domains with provenance on every fact.',
  },
  {
    title: 'Maintenance Intelligence',
    description:
      'Evaluate maintenance status (due, due soon, overdue, not applicable) from mileage and service history.',
  },
  {
    title: 'Vehicle Intelligence Report',
    description:
      'Compose decode, capabilities, maintenance, and evidence into one advisor-ready intelligence view.',
  },
  {
    title: 'Evidence & Data-Gap Honesty',
    description:
      'Preserve raw source data and clearly mark UNKNOWN when a fact is unverified — fail closed, never invent.',
  },
  {
    title: 'Service History',
    description:
      'Add, edit, and import service history so recommendations stay grounded in prior work.',
  },
  {
    title: 'Maintenance Timeline',
    description:
      'Visualize previous, current, and upcoming service needs on a clear timeline for advisor conversations.',
  },
  {
    title: 'Service Advisor Dashboard',
    description:
      'Browser workspace for advisors to decode a VIN and review intelligence, maintenance, and evidence panels.',
  },
  {
    title: 'Knowledge Mining Foundation',
    description:
      'Offline document-to-knowledge pipeline that builds provenance-tracked records for future live knowledge.',
  },
  {
    title: 'Shop System Integration Layer',
    description:
      'Vendor-neutral adapter architecture designed to sit alongside shop management systems — Tekmetric first.',
  },
] as const

export function absoluteUrl(path = '/') {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return new URL(normalized, SITE_URL).toString()
}

export function buildMetadata({
  title,
  description,
  path = '/',
}: {
  title?: string
  description?: string
  path?: string
}): Metadata {
  const fullTitle = title
    ? `${title} | ${SITE_NAME}`
    : `${SITE_NAME} | Automotive Service Intelligence`
  const fullDescription = description ?? DEFAULT_DESCRIPTION

  return {
    title: fullTitle,
    description: fullDescription,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description: fullDescription,
      url: absoluteUrl(path),
      siteName: SITE_NAME,
      type: 'website',
      images: [
        {
          url: absoluteUrl(HERO_IMAGES.og),
          width: 1536,
          height: 1024,
          alt: `${SITE_NAME} hero visual`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: fullDescription,
      images: [absoluteUrl(HERO_IMAGES.og)],
    },
  }
}
