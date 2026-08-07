/** Decorative schematic for the homepage About band -- shop context + intelligence layer. */
export function ShopFloorIllustration() {
  return (
    <div
      className="panel-shadow relative overflow-hidden rounded-[18px] border border-black/[0.06] bg-surface p-6 sm:p-8"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(226,39,38,0.04)_0%,transparent_42%)]" />

      <svg
        viewBox="0 0 420 360"
        className="relative mx-auto h-auto w-full max-w-[420px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="shop-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" stroke="#141414" strokeOpacity="0.05" />
          </pattern>
          <marker id="shop-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0 0L6 3L0 6Z" fill="#E22726" />
          </marker>
        </defs>

        <rect width="420" height="360" fill="url(#shop-grid)" />

        <rect x="28" y="28" width="364" height="72" rx="12" fill="#141414" />
        <text x="48" y="58" fill="#FFFFFF" fontSize="11" fontFamily="Bahnschrift SemiCondensed, Arial Narrow, sans-serif" letterSpacing="0.18em">SHOP FLOOR REALITY</text>
        <text x="48" y="78" fill="rgba(255,255,255,0.62)" fontSize="10" fontFamily="Segoe UI, sans-serif">Missed revenue, manual paperwork, faster without cutting corners</text>

        <rect x="28" y="124" width="170" height="88" rx="12" fill="#FFFFFF" stroke="#141414" strokeOpacity="0.1" />
        <text x="48" y="152" fill="#141414" fontSize="10" fontFamily="Bahnschrift SemiCondensed, Arial Narrow, sans-serif" letterSpacing="0.16em">TEKMETRIC</text>
        <text x="48" y="172" fill="#5D6166" fontSize="10" fontFamily="Segoe UI, sans-serif">System of record</text>
        <text x="48" y="190" fill="#5D6166" fontSize="10" fontFamily="Segoe UI, sans-serif">Jobs, vehicles, RO context</text>

        <rect x="222" y="124" width="170" height="88" rx="12" fill="#141414" />
        <text x="242" y="152" fill="#FFFFFF" fontSize="10" fontFamily="Bahnschrift SemiCondensed, Arial Narrow, sans-serif" letterSpacing="0.16em">TEKBOX</text>
        <text x="242" y="172" fill="rgba(255,255,255,0.68)" fontSize="10" fontFamily="Segoe UI, sans-serif">Intelligence layer</text>
        <text x="242" y="190" fill="rgba(255,255,255,0.68)" fontSize="10" fontFamily="Segoe UI, sans-serif">Vehicle context and maintenance</text>

        <path d="M198 168H222" stroke="#E22726" strokeWidth="2" strokeLinecap="round" markerEnd="url(#shop-arrow)" />
        <path d="M222 168H198" stroke="#141414" strokeOpacity="0.18" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="4 4" />

        <rect x="28" y="244" width="364" height="88" rx="12" fill="#FFFFFF" stroke="#141414" strokeOpacity="0.1" />
        <text x="48" y="274" fill="#141414" fontSize="10" fontFamily="Bahnschrift SemiCondensed, Arial Narrow, sans-serif" letterSpacing="0.16em">ADVISOR WORKFLOW</text>
        <text x="48" y="294" fill="#5D6166" fontSize="10" fontFamily="Segoe UI, sans-serif">Better recommendations with provenance-backed vehicle context</text>

        <rect x="48" y="306" width="92" height="18" rx="999" fill="rgba(226,39,38,0.1)" />
        <text x="58" y="318" fill="#E22726" fontSize="8" fontFamily="Segoe UI, sans-serif" letterSpacing="0.08em">PROVENANCE</text>
        <rect x="150" y="306" width="78" height="18" rx="999" fill="#EFEFEF" />
        <text x="160" y="318" fill="#5D6166" fontSize="8" fontFamily="Segoe UI, sans-serif" letterSpacing="0.08em">UNKNOWN OK</text>
        <rect x="238" y="306" width="118" height="18" rx="999" fill="#EFEFEF" />
        <text x="248" y="318" fill="#5D6166" fontSize="8" fontFamily="Segoe UI, sans-serif" letterSpacing="0.08em">FAIL CLOSED</text>
      </svg>
    </div>
  )
}