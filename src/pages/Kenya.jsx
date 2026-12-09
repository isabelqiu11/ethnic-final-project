import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'
import { kenyaEssay } from './kenyaEssay'
import './kenya.css'

const CITATIONS = [
  {
    token: '(Perrigo)',
    href: 'https://time.com/6247678/openai-chatgpt-kenya-workers/',
  },
  {
    token: '(Muldoon et al.)',
    href: 'https://link.springer.com/article/10.1007/s00146-023-01824-9',
  },
  {
    token: '(Mbioh)',
    href: 'https://www.cambridge.org/core/journals/international-journal-of-law-in-context/article/resisting-meta-content-moderation-diffraction-and-the-constitutive-power-of-kenyan-law-within-the-global-south/A19D6B252FC638918024C5BDA63666B0',
  },
  {
    token: '(Salami)',
    href: 'https://doi.org/10.1017/dap.2024.75',
  },
  {
    token: '(Hao)',
    href: 'https://www.technologyreview.com/2022/04/19/1049592/artificial-intelligence-colonialism/',
  },
]

const SOURCES = [
  {
    label: 'Billy Perrigo — OpenAI Used Kenyan Workers on Less Than $2 per Hour',
    href: 'https://time.com/6247678/openai-chatgpt-kenya-workers/',
  },
  {
    label: 'James Muldoon et al. — The Poverty of Ethical AI: Impact Sourcing and AI Supply Chains',
    href: 'https://link.springer.com/article/10.1007/s00146-023-01824-9',
  },
  {
    label:
      'Will R. Mbioh — Resisting Meta: Content Moderation, Diffraction and the Constitutive Power of Kenyan Law Within the Global South',
    href: 'https://www.cambridge.org/core/journals/international-journal-of-law-in-context/article/resisting-meta-content-moderation-diffraction-and-the-constitutive-power-of-kenyan-law-within-the-global-south/A19D6B252FC638918024C5BDA63666B0',
  },
  {
    label:
      "Aishat Oyenike Salami — Artificial Intelligence, Digital Colonialism, and the Implications for Africa's Future Development",
    href: 'https://doi.org/10.1017/dap.2024.75',
  },
  {
    label: 'Karen Hao — Artificial Intelligence Is Creating a New Colonial World Order',
    href: 'https://www.technologyreview.com/2022/04/19/1049592/artificial-intelligence-colonialism/',
  },
]

const citationHref = new Map(CITATIONS.map((item) => [item.token, item.href]))
const citationPattern = new RegExp(
  `(${CITATIONS.map((item) => item.token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
  'g',
)

function citedParts(text) {
  const parts = []
  let last = 0
  for (const match of text.matchAll(new RegExp(citationPattern.source, 'g'))) {
    const index = match.index ?? 0
    if (index > last) parts.push({ kind: 'text', value: text.slice(last, index) })
    parts.push({ kind: 'cite', value: match[0] })
    last = index + match[0].length
  }
  if (last < text.length) parts.push({ kind: 'text', value: text.slice(last) })
  return parts
}

function quotationsIn(paragraph) {
  const found = []
  const pattern = /“([^”]+)”/g
  for (const match of paragraph.matchAll(pattern)) {
    const quote = match[1]
    if (quote.length < 12) continue
    const after = paragraph.slice((match.index ?? 0) + match[0].length)
    const citation = CITATIONS.find((item) => after.includes(item.token))
    found.push({ quote, citation: citation?.token ?? '' })
  }
  return found
}

function CitedParagraph({ text }) {
  return citedParts(text).map((part, index) => {
    if (part.kind === 'text') return <span key={index}>{part.value}</span>
    return (
      <a
        key={index}
        href={citationHref.get(part.value)}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-terra decoration-2 underline-offset-[5px] hover:decoration-ink"
      >
        {part.value}
      </a>
    )
  })
}

function FieldNotes() {
  return (
    <svg viewBox="0 0 420 320" className="h-auto w-full" aria-hidden="true">
      <rect x="46" y="42" width="250" height="210" rx="22" fill="#DDD1C3" />
      <rect x="78" y="24" width="250" height="210" rx="22" fill="#FBF8F4" stroke="#929C87" strokeWidth="1.5" />
      <rect x="112" y="58" width="250" height="210" rx="22" fill="#F6F1E9" stroke="#283B49" strokeWidth="1.5" />
      <path d="M146 112h150" stroke="#B97865" strokeWidth="3" strokeLinecap="round" />
      <path d="M146 146h176M146 170h148M146 194h164M146 218h112" stroke="#283B49" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
      <circle cx="318" cy="246" r="18" fill="#B97865" />
      <circle cx="352" cy="78" r="8" fill="#929C87" />
    </svg>
  )
}

function useReadingProgress(ref) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    const update = () => {
      const rect = node.getBoundingClientRect()
      const total = node.offsetHeight - window.innerHeight
      if (total <= 0) {
        setProgress(0)
        return
      }
      const scrolled = Math.min(Math.max(-rect.top, 0), total)
      setProgress((scrolled / total) * 100)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ref])

  return progress
}

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const nodes = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!nodes.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) setActive(visible[0].target.id)
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: 0 },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [ids])

  return active
}

function Reveal({ children, className = '' }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const node = ref.current
    if (!node || shown) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0, rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [shown])

  return (
    <div ref={ref} className={`kenya-reveal ${shown ? 'is-in' : ''} ${className}`}>
      {children}
    </div>
  )
}

const sectionIds = [...kenyaEssay.sections.map((section) => section.id), 'sources']

export function Kenya() {
  usePageTitle('Kenya')
  const articleRef = useRef(null)
  const progress = useReadingProgress(articleRef)
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    const link = document.querySelector(`nav[aria-label="Sections"] a[href="#${active}"]`)
    const scroller = link?.closest('.kenya-nav-scroll')
    if (!link || !scroller || window.innerWidth >= 1024) return undefined
    const delta = link.getBoundingClientRect().left - scroller.getBoundingClientRect().left
    scroller.scrollBy({ left: delta - 12, behavior: 'auto' })
    return undefined
  }, [active])

  return (
    <article ref={articleRef}>
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-sand/70"
        role="progressbar"
        aria-label="Reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
      >
        <div className="kenya-progress h-full bg-ink transition-[width] duration-150" style={{ width: `${progress}%` }} />
      </div>

      <header className="rise mx-auto grid max-w-6xl items-center gap-8 px-5 pb-4 pt-12 md:px-8 md:pt-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-ink">Case file · Kenya</p>
          <h1 data-title="" className="mt-4 max-w-[12ch] font-display text-[clamp(3.2rem,6vw,5.4rem)] leading-[0.9] tracking-[-0.035em] text-ink">
            {kenyaEssay.title}
          </h1>
          <span className="rule-draw mt-7 block h-[3px] w-24 bg-terra" />
        </div>
        <div className="lg:col-span-5">
          <FieldNotes />
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 pb-20 md:px-8 lg:grid lg:grid-cols-12 lg:gap-12 lg:pb-28">
        <nav
          aria-label="Sections"
          className="sticky top-[3.7rem] z-30 -mx-5 mb-8 border-b border-sand bg-cream/95 px-5 py-3 backdrop-blur-md lg:top-28 lg:z-0 lg:col-span-3 lg:mx-0 lg:mb-0 lg:self-start lg:border-0 lg:bg-transparent lg:px-0 lg:py-0"
        >
          <p className="mb-2 hidden font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink lg:block">
            In this case
          </p>
          <ol className="kenya-nav-scroll flex gap-2 overflow-x-auto lg:flex-col lg:gap-1 lg:overflow-visible">
            {kenyaEssay.sections.map((section) => (
              <li key={section.id} className="shrink-0 lg:shrink">
                <a
                  href={`#${section.id}`}
                  aria-current={active === section.id ? 'true' : undefined}
                  className={`block max-w-[15rem] truncate rounded-full px-3 py-1.5 text-sm tracking-wide lg:max-w-none lg:whitespace-normal lg:rounded-none lg:px-0 lg:py-1.5 ${
                    active === section.id
                      ? 'bg-ink text-cream lg:bg-transparent lg:text-ink lg:underline lg:decoration-terra lg:decoration-2 lg:underline-offset-4'
                      : 'text-ink hover:underline hover:decoration-sand'
                  }`}
                >
                  {section.heading}
                </a>
              </li>
            ))}
            <li className="shrink-0 lg:shrink">
              <a
                href="#sources"
                aria-current={active === 'sources' ? 'true' : undefined}
                className={`block max-w-[15rem] truncate rounded-full px-3 py-1.5 text-sm tracking-wide lg:max-w-none lg:whitespace-normal lg:rounded-none lg:px-0 lg:py-1.5 ${
                  active === 'sources'
                    ? 'bg-ink text-cream lg:bg-transparent lg:text-ink lg:underline lg:decoration-terra lg:decoration-2 lg:underline-offset-4'
                    : 'text-ink hover:underline hover:decoration-sand'
                }`}
              >
                Sources & Further Reading
              </a>
            </li>
          </ol>
        </nav>

        <div className="lg:col-span-9">
          <div data-essay="">
            {kenyaEssay.sections.map((section, sectionIndex) => (
              <section
                key={section.id}
                id={section.id}
                className={`scroll-mt-36 border-t border-sand py-12 md:py-16 lg:scroll-mt-28 ${
                  sectionIndex % 2 === 1 ? '-mx-4 bg-sand/50 px-4 md:-mx-6 md:px-6' : ''
                }`}
              >
                <Reveal>
                  <h2
                    data-heading=""
                    className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] tracking-tight text-ink"
                  >
                    {section.heading}
                  </h2>
                  <div className="mt-6 max-w-3xl space-y-5 text-base leading-relaxed text-ink md:text-lg">
                    {section.paragraphs.map((paragraph, index) => (
                      <div key={`${section.id}-${index}`}>
                        <p data-paragraph="">
                          <CitedParagraph text={paragraph} />
                        </p>
                        {quotationsIn(paragraph).map((item) => (
                          <figure
                            key={item.quote}
                            aria-hidden="true"
                            className="my-8 rounded-[1.75rem] bg-ink px-6 py-7 text-cream md:px-9 md:py-9"
                          >
                            <blockquote className="font-display text-[clamp(1.6rem,3vw,2.15rem)] italic leading-snug">
                              “{item.quote}”
                            </blockquote>
                            {item.citation ? (
                              <figcaption className="mt-5 font-mono text-xs tracking-wide text-sand">
                                {item.citation}
                              </figcaption>
                            ) : null}
                          </figure>
                        ))}
                      </div>
                    ))}
                  </div>
                </Reveal>
              </section>
            ))}
          </div>

          <section id="sources" data-sources="" className="scroll-mt-36 border-t border-sand py-12 md:py-16 lg:scroll-mt-28">
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] tracking-tight text-ink">
              Sources & Further Reading
            </h2>
            <ol className="mt-8 divide-y divide-sand border-y border-sand">
              {SOURCES.map((source, index) => (
                <li key={source.href} className="py-5">
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="mt-2 block font-display text-2xl leading-snug tracking-tight text-ink underline decoration-sand decoration-2 underline-offset-4 group-hover:decoration-terra">
                      {source.label}
                    </span>
                    <span className="mt-2 block break-all font-mono text-[0.72rem] leading-relaxed text-ink">
                      {source.href}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
            <Link
              to="/prince-georges"
              className="mt-8 inline-flex text-sm tracking-wide text-ink underline decoration-terra decoration-2 underline-offset-4"
            >
              U.S. Case
            </Link>
          </section>
        </div>
      </div>
    </article>
  )
}
