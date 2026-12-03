import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { PromptReveal } from '../components/PromptReveal'
import { laterPages } from '../site'

export function Home() {
  useEffect(() => {
    document.title = 'Who Really Pays for AI?'
  }, [])

  return (
    <>
      <section className="mx-auto grid max-w-6xl items-start gap-12 px-5 pb-8 pt-12 md:px-8 md:pt-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-ink">
            Issue 01 · Ethnic Studies exhibition
          </p>
          <h1 className="mt-4 font-display text-[clamp(4.1rem,7.6vw,6.7rem)] leading-[0.86] tracking-[-0.04em] text-ink">
            AI isn’t
            <br />
            <span className="italic text-terra">magic.</span>
            <span className="mt-3 block">
              Someone{' '}
              <span className="italic">
                <span className="bg-terra/30 box-decoration-clone px-1.5">pays.</span>
              </span>
            </span>
          </h1>
          <span className="rule-draw mt-7 block h-[3px] w-24 bg-terra" />
          <p className="mt-7 max-w-md text-lg leading-relaxed text-ink">
            The answer shows up in a second. The people, electricity, water, and land it
            took do not. This exhibition asks who is left holding that bill, through
            environmental racism and colonial racial capitalism.
          </p>
          <a
            href="#prompt"
            className="mt-6 inline-flex text-sm tracking-wide text-ink underline decoration-terra decoration-2 underline-offset-4"
          >
            Open a prompt and look underneath
          </a>
        </div>

        <div id="prompt" className="scroll-mt-28 lg:col-span-7">
          <div className="mb-5 max-w-xl">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ink">
              01 — The screen
            </p>
            <h2 className="mt-2 font-display text-4xl leading-[1.02] tracking-tight text-ink">
              It answers fast. The costs do not.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink">
              Demonstration only. No live model, and no research findings. The layers name
              kinds of cost. Your sources have to fill them in.
            </p>
          </div>
          <PromptReveal />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ink">
            02 — Two places
          </p>
          <h2 className="mt-2 font-display text-4xl leading-[1.02] tracking-tight text-ink md:text-5xl">
            Same question, two case files.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink">
            One file asks who lives beside the infrastructure. The other asks who does the
            work the model does not mention. Both open a placeholder until the research is
            ready.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-12">
          <Link
            to="/prince-georges"
            className="group flex min-h-[24rem] flex-col justify-between rounded-[1.75rem] bg-ink p-7 text-cream transition duration-300 hover:-translate-y-1 md:col-span-7 md:p-10"
          >
            <div>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-sand">
                Case 01 · United States
              </p>
              <h3 className="mt-5 font-display text-4xl leading-[0.98] tracking-tight md:text-6xl">
                Prince George&apos;s County
              </h3>
              <p className="mt-5 max-w-md text-base leading-relaxed text-sand">
                Data centers, energy, water, and land — and the environmental-racism
                question of who is asked to live with them. Maryland. Evidence not entered.
              </p>
            </div>
            <span className="mt-10 inline-flex items-center gap-2 text-sm tracking-wide">
              Open the U.S. case
              <span className="text-cream transition group-hover:translate-x-1" aria-hidden="true">
                →
              </span>
            </span>
          </Link>

          <Link
            to="/kenya"
            className="group flex min-h-[24rem] flex-col justify-between rounded-[1.75rem] bg-sand p-7 text-ink transition duration-300 hover:-translate-y-1 md:col-span-5 md:mt-10 md:p-9"
          >
            <div>
              <p className="flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ink">
                <span className="h-px w-6 bg-sage" aria-hidden="true" />
                Case 02 · Kenya
              </p>
              <h3 className="mt-5 font-display text-4xl leading-[0.98] tracking-tight md:text-5xl">
                Kenya
              </h3>
              <p className="mt-5 text-base leading-relaxed text-ink">
                Labeling, checking, and moderating — the labor a chat window treats as
                automatic. The lens here is colonial racial capitalism. Evidence not entered.
              </p>
            </div>
            <span className="mt-10 inline-flex items-center gap-2 text-sm tracking-wide">
              Open the Kenya case
              <span className="transition group-hover:translate-x-1" aria-hidden="true">
                →
              </span>
            </span>
          </Link>
        </div>
      </section>

      <section className="border-t border-sand">
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
          <h2 className="font-display text-3xl tracking-tight text-ink">The rest of the issue</h2>
          <ul className="mt-6 divide-y divide-sand border-y border-sand">
            {laterPages.map((page) => (
              <li key={page.to}>
                <Link
                  to={page.to}
                  className="group grid grid-cols-[auto_1fr] items-baseline gap-x-5 py-5 md:grid-cols-[4rem_1fr_auto]"
                >
                  <span className="font-mono text-sm text-ink">{page.index}</span>
                  <span>
                    <span className="block font-display text-2xl tracking-tight text-ink group-hover:italic">
                      {page.title}
                    </span>
                    <span className="mt-1 block text-sm text-ink">{page.note}</span>
                  </span>
                  <span className="col-start-2 mt-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink md:col-start-auto md:mt-0">
                    Placeholder
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
