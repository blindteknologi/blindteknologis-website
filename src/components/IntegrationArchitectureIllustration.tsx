/** Decorative schematic for the homepage Integrations band -- adapter architecture. */
export function IntegrationArchitectureIllustration() {
  return (
    <div
      className="panel-shadow relative overflow-hidden rounded-[18px] border border-black/[0.06] bg-surface p-6 sm:p-8"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(225deg,rgba(226,39,38,0.05)_0%,transparent_40%)]" />

      <svg
        viewBox="0 0 420 360"
        className="relative mx-auto h-auto w-full max-w-[420px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="integration-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" stroke="#141414" strokeOpacity="0.05" />
          </pattern>
        </defs>

        <rect width="420" height="360" fill="url(#integration-grid)" />

        <rect x="118" y="36" width="184" height="96" rx="14" fill="#141414" />
        <text x="138" y="66" fill="#FFFFFF" fontSize="11" fontFamily="Bahnschrift SemiCondensed, Arial Narrow, sans-serif" letterSpacing="0.18em">VENDOR-NEUTRAL CORE</text>
        <text x="138" y="86" fill="rgba(255,255,255,0.68)" fontSize="10" fontFamily="Segoe UI, sans-serif">Vehicle intelligence, maintenance, evidence</text>
        <text x="138" y="104" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="Segoe UI, sans-serif">No SMS business logic embedded here</text>

        <rect x="28" y="168" width="132" height="92" rx="12" fill="#FFFFFF" stroke="#E22726" strokeWidth="1.5" />
        <text x="48" y="198" fill="#E22726" fontSize="10" fontFamily="Bahnschrift SemiCondensed, Arial Narrow, sans-serif" letterSpacing="0.16em">TEKMETRIC</text>
        <text x="48" y="218" fill="#5D6166" fontSize="10" fontFamily="Segoe UI, sans-serif">First adapter path</text>
        <text x="48" y="236" fill="#5D6166" fontSize="10" fontFamily="Segoe UI, sans-serif">API access in progress</text>

        <rect x="260" y="168" width="132" height="92" rx="12" fill="#FFFFFF" stroke="#141414" strokeOpacity="0.12" strokeDasharray="6 5" />
        <text x="280" y="198" fill="#5D6166" fontSize="10" fontFamily="Bahnschrift SemiCondensed, Arial Narrow, sans-serif" letterSpacing="0.16em">FUTURE SMS</text>
        <text x="280" y="218" fill="#5D6166" fontSize="10" fontFamily="Segoe UI, sans-serif">Evaluated after proof</text>
        <text x="280" y="236" fill="#5D6166" fontSize="10" fontFamily="Segoe UI, sans-serif">No unverified logos</text>

        <path d="M160 168V132" stroke="#E22726" strokeWidth="2" strokeLinecap="round" />
        <path d="M160 132H210" stroke="#E22726" strokeWidth="2" strokeLinecap="round" />
        <path d="M326 168V132" stroke="#141414" strokeOpacity="0.18" strokeWidth="1.5" strokeDasharray="5 4" />
        <path d="M326 132H210" stroke="#141414" strokeOpacity="0.18" strokeWidth="1.5" strokeDasharray="5 4" />

        <rect x="28" y="284" width="364" height="52" rx="12" fill="#EFEFEF" />
        <text x="48" y="308" fill="#141414" fontSize="10" fontFamily="Bahnschrift SemiCondensed, Arial Narrow, sans-serif" letterSpacing="0.16em">ADAPTER LAYER ONLY</text>
        <text x="48" y="324" fill="#5D6166" fontSize="10" fontFamily="Segoe UI, sans-serif">Shop context maps in. Intelligence stays vendor-neutral.</text>

        <circle cx="392" cy="52" r="6" fill="#E22726" />
        <text x="318" y="56" fill="#E22726" fontSize="8" fontFamily="Segoe UI, sans-serif" letterSpacing="0.12em">ACTIVE PATH</text>
      </svg>
    </div>
  )
}