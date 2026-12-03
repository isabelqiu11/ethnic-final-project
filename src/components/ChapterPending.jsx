import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'
import { ArrowIcon } from './Icons'

export default function ChapterPending({ number, title, detail }) {
  usePageTitle(title)

  return (
    <article className="mx-auto flex min-h-[70svh] max-w-6xl flex-col justify-center px-5 py-24 sm:px-8">
      <p className="flex items-center gap-3 font-mono text-xs tracking-[0.18em]">
        <span className="h-px w-6 bg-terra" aria-hidden="true" />
        Chapter {number}
      </p>
      <h1 className="mt-4 max-w-3xl font-display text-[clamp(3.2rem,7vw,6rem)] leading-[0.92] tracking-[-0.035em]">
        {title}
      </h1>
      {detail && <p className="mt-4 font-display text-2xl italic">{detail}</p>}
      <p className="mt-8 max-w-xl text-lg font-light leading-relaxed">
        This chapter is part of the exhibition, and it is not designed yet. The cover is up for
        review first. Navigation is already in place so you can see how the issue is organized.
      </p>
      <Link
        to="/"
        className="mt-10 inline-flex w-fit items-center gap-4 rounded-full bg-slate py-1.5 pl-5 pr-1.5 text-cream"
      >
        Back to the cover
        <span className="grid h-11 w-11 place-items-center rounded-full bg-terra text-slate">
          <ArrowIcon />
        </span>
      </Link>
    </article>
  )
}
