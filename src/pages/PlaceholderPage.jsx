import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export function PlaceholderPage({ kicker, title, lede }) {
  useEffect(() => {
    document.title = `${title} · Who Really Pays for AI?`
  }, [title])

  return (
    <article className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
      <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ink">{kicker}</p>
      <h1 className="mt-4 font-display text-5xl leading-[0.95] tracking-tight text-ink md:text-7xl">
        {title}
      </h1>
      <span className="rule-draw mt-6 block h-[3px] w-20 bg-sage" />
      <p className="mt-6 text-lg leading-relaxed text-ink">{lede}</p>
      <div className="mt-10 rounded-[1.5rem] border-l-4 border-terra bg-sand p-6 md:p-8">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink">
          Phase 1 placeholder
        </p>
        <p className="mt-3 leading-relaxed text-ink">
          The route works. The full page waits until the homepage design is approved. No
          statistics or citations belong here yet.
        </p>
      </div>
      <Link
        to="/"
        className="mt-8 inline-flex text-sm tracking-wide text-ink underline decoration-terra decoration-2 underline-offset-4"
      >
        Return home
      </Link>
    </article>
  )
}
