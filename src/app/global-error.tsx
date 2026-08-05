'use client'

import Link from 'next/link'

type GlobalErrorProps = {
  error: Error & { digest?: string }
  reset: () => void
}

export default function GlobalError({ reset }: GlobalErrorProps) {
  return (
    <html lang="en">
      <body className="bg-white text-charcoal">
        <main className="mx-auto flex min-h-screen max-w-lg flex-col items-start justify-center px-6 py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-red">
            Something went wrong
          </p>
          <h1 className="mt-4 text-3xl font-semibold">We could not load this page.</h1>
          <p className="mt-4 text-base leading-7 text-copy">
            Try again, or return to the Blind Teknologis homepage.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="rounded-full bg-brand-red px-5 py-2.5 text-sm font-semibold text-white"
            >
              Try again
            </button>
            <Link
              href="/"
              className="rounded-full border border-black/10 px-5 py-2.5 text-sm font-semibold text-charcoal"
            >
              Back to Home
            </Link>
          </div>
        </main>
      </body>
    </html>
  )
}
