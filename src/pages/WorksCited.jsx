import { useEffect } from 'react'
import { worksCited } from './worksCitedSource'
import './worksCited.css'

const URL_PATTERN = /(?:https?:\/\/|www\.|link\.springer\.com\/|time\.com\/)\S+/g

const CARD_ACCENTS = ['border-terra', 'border-sage', 'border-ink']

function destinationFor(url) {
  return /^https?:\/\//.test(url) ? url : `https://${url}`
}

function Citation({ text }) {
  const parts = []
  let last = 0

  for (const match of text.matchAll(new RegExp(URL_PATTERN.source, 'g'))) {
    const index = match.index ?? 0
    const token = match[0]
    const visible = token.endsWith('.') ? token.slice(0, -1) : token
    if (index > last) parts.push({ kind: 'text', value: text.slice(last, index) })
    parts.push({ kind: 'link', value: visible, href: destinationFor(visible) })
    last = index + visible.length
  }

  if (last < text.length) parts.push({ kind: 'text', value: text.slice(last) })

  return parts.map((part, index) => {
    if (part.kind === 'text') return <span key={index}>{part.value}</span>
    return (
      <a
        key={index}
        href={part.href}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-terra decoration-1 underline-offset-[3px] transition-colors hover:decoration-ink"
      >
        {part.value}
      </a>
    )
  })
}

export function WorksCited() {
  useEffect(() => {
    document.title = 'Works Cited & Credits | Who Really Pays for AI?'
  }, [])

  return (
    <article className="mx-auto max-w-6xl px-5 pb-20 pt-12 md:px-8 md:pt-16 md:pb-28">
      <header className="rise max-w-3xl">
        <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-ink">Field guide · Sources</p>
        <h1 className="mt-4 font-display text-[clamp(3rem,6vw,5.4rem)] leading-[0.92] tracking-[-0.035em] text-ink">
          Works Cited & Credits
        </h1>
        <span className="rule-draw mt-7 block h-[3px] w-24 bg-terra" />
      </header>

      <section aria-labelledby="works-cited-heading" className="mt-14 border-t border-sand pt-12 md:mt-16">
        <h2 id="works-cited-heading" className="font-display text-4xl tracking-tight text-ink md:text-5xl">
          Works Cited
        </h2>
        <ol className="mt-8 max-w-3xl list-none space-y-6 p-0 text-[1.02rem] leading-relaxed text-ink">
          {worksCited.entries.map((entry) => (
            <li key={entry} data-citation="" className="cite-entry">
              <Citation text={entry} />
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="responsibilities-heading" className="mt-16 border-t border-sand pt-12 md:mt-20">
        <h2 id="responsibilities-heading" className="font-display text-4xl tracking-tight text-ink md:text-5xl">
          Responsibilities & Tasks
        </h2>
        <ul className="mt-8 grid list-none gap-5 p-0 md:grid-cols-3">
          {worksCited.roles.map((person, index) => (
            <li key={person.name}>
              <article
                className={`flex h-full flex-col rounded-[1.5rem] border border-sand border-t-4 bg-sheet p-6 transition duration-300 hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none ${CARD_ACCENTS[index]}`}
              >
                <h3 className="font-display text-3xl tracking-tight text-ink">{person.name}</h3>
                <p data-role="" className="mt-4 leading-relaxed text-ink">
                  {person.description}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="disclosure-heading" className="mt-16 border-t border-sand pt-12 md:mt-20">
        <h2 id="disclosure-heading" className="font-display text-4xl tracking-tight text-ink md:text-5xl">
          AI-Assisted Development Disclosure
        </h2>
        <div className="mt-8 max-w-3xl rounded-[1.5rem] border border-sand border-l-4 border-l-terra bg-sand/40 p-6 md:p-8">
          <div className="space-y-4 leading-relaxed text-ink">
            <p>
              This website was developed with the assistance of Cursor, an AI-assisted coding tool,
              which was used to support the technical development, design, layout, and functionality
              of the website.
            </p>
            <p>
              The group members—Amber Kim, Isabel Qiu, and Landon Fringer—were responsible for
              researching the project&apos;s topics, developing and reviewing the educational
              material, connecting their findings to ETHSTD 11AC course readings, and verifying and
              citing the sources used throughout the website.
            </p>
            <p>
              Cursor&apos;s role was to support the technical implementation and presentation of the
              educational resource, while the group maintained responsibility for its academic
              content and final decisions.
            </p>
          </div>
        </div>
      </section>
    </article>
  )
}
