import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'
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
import { princeGeorgesEssay, princeGeorgesLinks } from './princeGeorgesSource'

const MARKS = ['4.1 million square ft', '0.94 out of 1.0', '13 football fields']

function CloudAndBuilding() {
  return (
    <svg viewBox="0 0 420 260" className="h-auto w-full" aria-hidden="true">
      <path
        d="M78 118c0-28 22-48 50-48 8 0 16 2 22 6 10-22 42-30 64-14 8-18 32-24 50-14 22 12 24 42 8 60h-176c-22 0-40-14-40-36z"
        fill="#DDD1C3"
      />
      <path d="M250 168v-52M286 168v-70M322 168v-40" stroke="#283B49" strokeWidth="10" strokeLinecap="round" />
      <path d="M228 168h116" stroke="#B97865" strokeWidth="3" strokeLinecap="round" />
      <rect x="262" y="96" width="16" height="10" rx="1" fill="#929C87" />
      <rect x="298" y="78" width="16" height="10" rx="1" fill="#929C87" />
    </svg>
  )
}

export function PrinceGeorges() {
  usePageTitle("Prince George's County")
  const articleRef = useRef(null)
  const progress = useReadingProgress(articleRef)
  const ids = princeGeorgesEssay.sections.map((section) => section.id)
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
      <header className="mx-auto grid max-w-6xl items-center gap-8 px-5 pb-4 pt-12 md:px-8 md:pt-16 lg:grid-cols-12">
        <div className="rise lg:col-span-7">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-ink">U.S. Case Study</p>
          <h1 className="mt-4 font-display text-[clamp(3.2rem,6.4vw,5.6rem)] leading-[0.9] tracking-[-0.035em] text-ink">
            Prince George&apos;s County
          </h1>
          <p className="mt-5 max-w-lg font-display text-2xl italic leading-snug text-ink md:text-3xl">
            The Environmental Cost of AI
          </p>
          <span className="rule-draw mt-7 block h-[3px] w-24 bg-sage" />
        </div>
        <div className="rounded-[1.75rem] bg-sand/70 p-4 lg:col-span-5">
          <CloudAndBuilding />
          <p className="px-2 pb-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink">
            Prince George&apos;s County, Maryland
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 pb-20 md:px-8 lg:grid lg:grid-cols-12 lg:gap-12 lg:pb-28">
        <SectionNav sections={princeGeorgesEssay.sections} active={active} label="Case sections" />
        <div className="lg:col-span-9">
          <p data-line="" className="essay-prose font-display text-2xl leading-snug text-ink">
            {princeGeorgesEssay.title}
          </p>
          {princeGeorgesEssay.sections.map((section, sectionIndex) => (
            <section
              key={section.id}
              id={section.id}
              className={`scroll-mt-36 py-12 md:py-16 lg:scroll-mt-28 ${
                sectionIndex === 4
                  ? 'rounded-[1.75rem] border border-sand bg-sheet px-5 md:px-8'
                  : 'border-t border-sand'
              } ${sectionIndex === 2 ? '-mx-4 bg-sand/40 px-4 md:-mx-6 md:px-6' : ''}`}
            >
              <Reveal>
                <h2
                  data-line=""
                  className="font-display text-[clamp(1.8rem,3.6vw,2.8rem)] leading-[1.05] tracking-tight text-ink"
                >
                  {section.heading}
                </h2>
                <div className="essay-prose mt-6 max-w-3xl space-y-5 text-base leading-relaxed text-ink md:text-lg">
                  {section.paragraphs.map((paragraph, index) => (
                    <div key={`${section.id}-${index}`}>
                      <p data-line="">
                        <LinkedProse text={paragraph} links={princeGeorgesLinks} />
                      </p>
                      {MARKS.filter((mark) => paragraph.includes(mark)).map((mark) => (
                        <p
                          key={mark}
                          aria-hidden="true"
                          className="mt-4 inline-block rounded-full bg-ink px-4 py-2 font-mono text-sm text-cream"
                        >
                          {mark}
                        </p>
                      ))}
                      {pullQuotes(paragraph, princeGeorgesLinks).map((item) => (
                        <QuoteCard key={item.quote} quote={item.quote} citation={item.citation} />
                      ))}
                    </div>
                  ))}
                </div>
              </Reveal>
            </section>
          ))}
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 border-t border-sand pt-8 text-sm">
            <Link to="/colonialism-and-ai" className="text-ink underline decoration-terra decoration-2 underline-offset-4">
              Colonialism & AI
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
