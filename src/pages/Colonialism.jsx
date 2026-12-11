import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'
import { colonialismEssay, colonialismLinks } from './colonialismSource'
import {
  LinkedProse,
  Progress,
  QuoteCard,
  Reveal,
  SectionNav,
  pullQuotes,
  useActiveSection,
  useReadingProgress,
} from './essay'

const ACCENTS = ['bg-sage', 'bg-terra', 'bg-ink']

function ConceptMarks() {
  return (
    <div className="grid grid-cols-3 gap-3" aria-hidden="true">
      <svg viewBox="0 0 120 88" className="h-auto w-full">
        <path d="M8 62c18-28 34-28 52 0s34 28 52 0" fill="none" stroke="#929C87" strokeWidth="2" />
        <path d="M8 74h104" stroke="#B97865" strokeWidth="2" strokeLinecap="round" />
        <circle cx="28" cy="40" r="4" fill="#283B49" />
      </svg>
      <svg viewBox="0 0 120 88" className="h-auto w-full">
        <rect x="18" y="28" width="34" height="40" rx="4" fill="#DDD1C3" />
        <rect x="58" y="16" width="40" height="52" rx="4" fill="#FBF8F4" stroke="#283B49" />
        <path d="M68 36h20M68 46h14" stroke="#B97865" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 120 88" className="h-auto w-full">
        <rect x="22" y="22" width="76" height="48" rx="8" fill="none" stroke="#283B49" strokeWidth="1.6" />
        <path d="M40 46h40M60 32v28" stroke="#929C87" strokeWidth="2" strokeLinecap="round" />
        <circle cx="60" cy="46" r="5" fill="#B97865" />
      </svg>
    </div>
  )
}

export function Colonialism() {
  usePageTitle('Colonialism & AI')
  const articleRef = useRef(null)
  const progress = useReadingProgress(articleRef)
  const ids = colonialismEssay.sections.map((section) => section.id)
  const active = useActiveSection(ids)

  useEffect(() => {
    const link = document.querySelector(`a[href="#${active}"]`)
    const scroller = link?.closest('.essay-nav')
    if (!link || !scroller || window.innerWidth >= 1024) return
    const delta = link.getBoundingClientRect().left - scroller.getBoundingClientRect().left
    scroller.scrollBy({ left: delta - 12, behavior: 'auto' })
  }, [active])

  return (
    <article ref={articleRef}>
      <Progress value={progress} />
      <header className="rise mx-auto grid max-w-6xl items-center gap-10 px-5 pb-6 pt-12 md:px-8 md:pt-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-ink">Colonialism & AI</p>
          <h1 className="mt-4 font-display text-[clamp(3.4rem,7vw,6rem)] leading-[0.9] tracking-[-0.035em] text-ink">
            Looking Beyond
          </h1>
          <p className="mt-5 max-w-xl font-display text-2xl italic leading-snug text-ink md:text-3xl">
            The European Colonial Model, Settler Colonialism, and the Anthropocene in Relation to
            Generative AI
          </p>
          <span className="rule-draw mt-7 block h-[3px] w-24 bg-terra" />
        </div>
        <div className="lg:col-span-5">
          <ConceptMarks />
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 pb-20 md:px-8 lg:grid lg:grid-cols-12 lg:gap-12 lg:pb-28">
        <SectionNav sections={colonialismEssay.sections} active={active} label="Concepts" />
        <div className="lg:col-span-9">
          <p data-line="" className="essay-prose max-w-3xl font-display text-xl leading-snug text-ink">
            {colonialismEssay.title}
          </p>
          {colonialismEssay.sections.map((section, sectionIndex) => (
            <section
              key={section.id}
              id={section.id}
              className={`scroll-mt-36 border-t border-sand py-12 md:py-16 lg:scroll-mt-28 ${
                sectionIndex === 1 ? '-mx-4 bg-sand/50 px-4 md:-mx-6 md:px-6' : ''
              }`}
            >
              <Reveal>
                <p className="flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink">
                  <span className={`h-1.5 w-1.5 rounded-full ${ACCENTS[sectionIndex]}`} aria-hidden="true" />
                  {String(sectionIndex + 1).padStart(2, '0')}
                </p>
                <h2
                  data-line=""
                  className="mt-3 font-display text-[clamp(2rem,4vw,3.3rem)] leading-[1.02] tracking-tight text-ink"
                >
                  {section.heading}
                </h2>
                <div className="essay-prose mt-6 max-w-3xl space-y-5 text-base leading-relaxed text-ink md:text-lg">
                  {section.paragraphs.map((paragraph, index) => (
                    <div key={`${section.id}-${index}`}>
                      <p data-line="">
                        <LinkedProse text={paragraph} links={colonialismLinks} />
                      </p>
                      {pullQuotes(paragraph, colonialismLinks).map((item) => (
                        <QuoteCard key={item.quote} quote={item.quote} citation={item.citation} />
                      ))}
                    </div>
                  ))}
                </div>
              </Reveal>
            </section>
          ))}
          <div className="flex flex-wrap gap-x-6 gap-y-3 border-t border-sand pt-8 text-sm">
            <Link to="/prince-georges" className="text-ink underline decoration-terra decoration-2 underline-offset-4">
              U.S. Case Study
            </Link>
            <Link to="/kenya" className="text-ink underline decoration-terra decoration-2 underline-offset-4">
              Kenya
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
