import { useEffect, useRef, useState } from 'react'
import './essay.css'

export function parseEssay(source, headings) {
  const known = new Set(headings)
  const lines = source
    .replace(/^\uFEFF/, '')
    .replace(/\r/g, '')
    .split('\n')
    .filter((line) => line.trim())
  const title = lines[0]
  const sections = []
  let current = null

  lines.slice(1).forEach((line, index) => {
    if (known.has(line.trim())) {
      current = { id: `part-${sections.length + 1}`, heading: line, paragraphs: [] }
      sections.push(current)
      return
    }
    if (!current) {
      throw new Error(`Text before the first section heading, line ${index + 2}`)
    }
    current.paragraphs.push(line)
  })

  return { title, sections }
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function LinkedProse({ text, links = [] }) {
  if (!links.length) return text
  const pattern = new RegExp(links.map((item) => escapeRegExp(item.token)).join('|'), 'g')
  const hrefs = new Map(links.map((item) => [item.token, item.href]))
  const parts = []
  let last = 0

  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0
    if (index > last) parts.push({ kind: 'text', value: text.slice(last, index) })
    parts.push({ kind: 'link', value: match[0] })
    last = index + match[0].length
  }
  if (last < text.length) parts.push({ kind: 'text', value: text.slice(last) })

  return parts.map((part, index) => {
    if (part.kind === 'text') return <span key={index}>{part.value}</span>
    return (
      <a
        key={index}
        href={hrefs.get(part.value)}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-terra decoration-2 underline-offset-[5px] hover:decoration-ink"
      >
        {part.value}
      </a>
    )
  })
}

export function pullQuotes(paragraph, links = []) {
  const quotes = []
  for (const match of paragraph.matchAll(/“[^”]+”|"[^"]+"/g)) {
    const inner = match[0].slice(1, -1)
    if (inner.length < 55) continue
    const after = paragraph.slice((match.index ?? 0) + match[0].length)
    const citation = links.find((item) => after.includes(item.token))
    quotes.push({ quote: match[0], citation: citation?.token ?? '' })
  }
  return quotes
}

export function useActiveSection(ids) {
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

export function useReadingProgress(ref) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    const update = () => {
      const total = node.offsetHeight - window.innerHeight
      if (total <= 0) {
        setProgress(0)
        return
      }
      const scrolled = Math.min(Math.max(-node.getBoundingClientRect().top, 0), total)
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

export function Reveal({ children }) {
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
      { threshold: 0, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [shown])

  return (
    <div ref={ref} className={`essay-reveal ${shown ? 'is-in' : ''}`}>
      {children}
    </div>
  )
}

export function SectionNav({ sections, active, label }) {
  return (
    <nav
      aria-label={label}
      className="sticky top-[3.7rem] z-30 -mx-5 mb-8 border-b border-sand bg-cream/95 px-5 py-3 backdrop-blur-md lg:top-28 lg:z-0 lg:col-span-3 lg:mx-0 lg:mb-0 lg:self-start lg:border-0 lg:bg-transparent lg:px-0 lg:py-0"
    >
      <ol className="essay-nav flex gap-2 overflow-x-auto lg:flex-col lg:gap-1 lg:overflow-visible">
        {sections.map((section) => (
          <li key={section.id} className="shrink-0 lg:shrink">
            <a
              href={`#${section.id}`}
              aria-current={active === section.id ? 'true' : undefined}
              className={`block max-w-[16rem] truncate rounded-full px-3 py-1.5 text-sm tracking-wide lg:max-w-none lg:whitespace-normal lg:rounded-none lg:px-0 lg:py-1.5 ${
                active === section.id
                  ? 'bg-ink text-cream lg:bg-transparent lg:text-ink lg:underline lg:decoration-terra lg:decoration-2 lg:underline-offset-4'
                  : 'text-ink hover:underline hover:decoration-sand'
              }`}
            >
              {section.heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function Progress({ value }) {
  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-sand/70"
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value)}
    >
      <div className="h-full bg-ink" style={{ width: `${value}%` }} />
    </div>
  )
}

export function QuoteCard({ quote, citation }) {
  return (
    <figure aria-hidden="true" className="my-8 rounded-[1.75rem] bg-ink px-6 py-7 text-cream md:px-9">
      <blockquote className="font-display text-[clamp(1.45rem,2.6vw,2rem)] italic leading-snug">{quote}</blockquote>
      {citation ? <figcaption className="mt-5 font-mono text-xs tracking-wide text-sand">{citation}</figcaption> : null}
    </figure>
  )
}
