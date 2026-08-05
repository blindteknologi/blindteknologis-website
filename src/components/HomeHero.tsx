'use client'

import Link from 'next/link'
import { ArrowRight, CircleCheck } from 'lucide-react'
import { HERO_BACKDROP_OPACITY, HERO_BULLETS, HERO_IMAGES } from '@/lib/site'

export function HomeHero() {
  return (
    <section id="top" className="bg-white [scroll-margin-top:92px]">
      <div className="section-shell py-6 sm:py-8 lg:py-10">
        <div className="relative isolate overflow-hidden rounded-[10px] bg-charcoal text-white">
          <div className="absolute inset-0" aria-hidden="true">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url(${HERO_IMAGES.home})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center right',
                opacity: HERO_BACKDROP_OPACITY.home,
              }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,20,20,0.88)_0%,rgba(20,20,20,0.78)_44%,rgba(20,20,20,0.58)_100%)]" />
            <div className="absolute inset-0 bg-black/12" />
            <div className="absolute inset-0 shadow-[inset_0_0_140px_rgba(0,0,0,0.42)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(226,39,38,0.18),transparent_30%)]" />
          </div>

          <div className="relative px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
            <div className="max-w-[36rem]">
              <p className="eyebrow">Built for Shop Owners</p>
              <h1 className="font-display mt-3 text-[2.4rem] leading-[0.95] font-semibold uppercase tracking-[0.01em] sm:text-[3.1rem] lg:text-[3.55rem]">
                Stop Losing Jobs.
                <br />
                Start Maximizing
                <br />
                <span className="text-brand-red">Every Opportunity.</span>
              </h1>
              <p className="mt-4 max-w-xl text-[0.92rem] leading-7 text-white/76">
                Blind Teknologis is building TekBox — a knowledge platform in active development that
                sits on top of shop systems like Tekmetric to deliver provenance-backed vehicle
                intelligence and honest data-gap handling.
              </p>

              <ul className="mt-5 space-y-2.5">
                {HERO_BULLETS.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-sm leading-6 text-white/78"
                  >
                    <CircleCheck
                      size={16}
                      className="mt-1 shrink-0 text-brand-red"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/request-early-access/"
                  className="pill-button bg-brand-red text-white shadow-[0_18px_34px_rgba(226,39,38,0.2)] hover:bg-brand-red-strong"
                >
                  Request Early Access
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <Link
                  href="/products/"
                  className="pill-button border border-white/16 bg-white/6 text-white backdrop-blur-sm hover:bg-white/10"
                >
                  Product Status
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
