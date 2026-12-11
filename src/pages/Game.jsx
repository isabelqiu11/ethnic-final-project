import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gameAnswers, gameEvidence } from '../data/gameEvidence'
import { usePageTitle } from '../hooks/usePageTitle'

function shuffle(items) {
  const next = [...items]
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const current = next[i]
    next[i] = next[j]
    next[j] = current
  }
  return next
}

export function Game() {
  usePageTitle('Follow the Evidence')
  const [order, setOrder] = useState(() => shuffle(gameEvidence))
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [firstAttempt, setFirstAttempt] = useState(true)
  const [missed, setMissed] = useState([])
  const [solved, setSolved] = useState(false)
  const [done, setDone] = useState(false)
  const headingRef = useRef(null)

  const card = order[round]
  const answer = gameAnswers.find((item) => item.id === card.sourceId)
  const total = order.length

  useEffect(() => {
    headingRef.current?.focus()
  }, [round, done])

  function choose(id) {
    if (solved) return
    if (id === card.sourceId) {
      if (firstAttempt) setScore((current) => current + 1)
      setSolved(true)
      return
    }
    setFirstAttempt(false)
    setMissed((current) => (current.includes(id) ? current : [...current, id]))
  }

  function nextRound() {
    if (round + 1 >= total) {
      setDone(true)
      return
    }
    setRound((current) => current + 1)
    setFirstAttempt(true)
    setMissed([])
    setSolved(false)
  }

  function playAgain() {
    setOrder(shuffle(gameEvidence))
    setRound(0)
    setScore(0)
    setFirstAttempt(true)
    setMissed([])
    setSolved(false)
    setDone(false)
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
      <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-ink">
        Interactive investigation
      </p>
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="mt-3 max-w-3xl font-display text-5xl leading-[0.95] tracking-tight text-ink outline-none md:text-6xl"
      >
        Follow the Evidence
      </h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink">
        Can you connect the evidence to the hidden costs of AI?
      </p>

      {done ? (
        <div className="mt-10 max-w-3xl rounded-[1.75rem] border border-sand bg-sheet p-7 md:p-10">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ink">
            Investigation complete
          </p>
          <p className="mt-3 font-display text-4xl leading-tight tracking-tight text-ink md:text-5xl">
            {score} of {total} correct on the first try.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={playAgain}
              className="rounded-full bg-ink px-5 py-3 text-sm tracking-wide text-cream transition hover:bg-ink/90 motion-reduce:transition-none"
            >
              Play Again
            </button>
            {gameAnswers.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                className="rounded-full border border-sand px-5 py-3 text-center text-sm tracking-wide text-ink transition hover:bg-sand motion-reduce:transition-none"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="mt-8 flex flex-wrap items-baseline justify-between gap-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink">
            <p>
              Round {round + 1} of {total}
            </p>
            <p>First-try score {score}</p>
          </div>
          <div
            className="mt-3 h-1.5 overflow-hidden rounded-full bg-sand"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={total}
            aria-valuenow={round + 1}
            aria-label={`Round ${round + 1} of ${total}`}
          >
            <div
              className="h-full bg-terra motion-safe:transition-[width] motion-safe:duration-300"
              style={{ width: `${((round + 1) / total) * 100}%` }}
            />
          </div>

          <article className="mt-8 rounded-[1.75rem] border border-sand bg-sheet p-6 shadow-[0_1px_0_rgba(40,59,73,0.04)] md:p-10">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ink">
              Evidence file {String(round + 1).padStart(2, '0')}
            </p>
            <blockquote className="mt-5 max-w-3xl whitespace-pre-wrap font-display text-2xl leading-snug tracking-tight text-ink md:text-3xl">
              {card.excerpt}
            </blockquote>
          </article>

          <div
            className="mt-6 grid gap-3 md:grid-cols-3"
            role="group"
            aria-label="Which section is this evidence from?"
          >
            {gameAnswers.map((item) => {
              const wrong = missed.includes(item.id)
              const right = solved && item.id === card.sourceId
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => choose(item.id)}
                  disabled={solved}
                  aria-pressed={right}
                  className={`rounded-[1.25rem] border px-5 py-5 text-left font-display text-2xl leading-tight tracking-tight text-ink transition hover:-translate-y-0.5 hover:bg-sand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:hover:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
                    right
                      ? 'border-sage bg-sage/25'
                      : wrong
                        ? 'border-terra bg-terra/10'
                        : 'border-sand bg-cream'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          <div className="mt-5 min-h-8" aria-live="polite">
            {missed.length > 0 && !solved ? (
              <p className="font-display text-2xl text-ink">Try again</p>
            ) : null}
            {solved ? (
              <div className="max-w-3xl">
                <p className="font-display text-2xl text-ink">Correct!</p>
                <p className="mt-3 whitespace-pre-wrap text-base leading-relaxed text-ink">
                  {card.sectionHeading}
                </p>
                <Link
                  to={answer.to}
                  className="mt-2 inline-flex text-sm tracking-wide text-ink underline decoration-terra decoration-2 underline-offset-4"
                >
                  {answer.label}
                </Link>
                <details className="mt-5 rounded-[1.25rem] border border-sand bg-sand/40 p-5">
                  <summary className="cursor-pointer font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink">
                    Read the surrounding paragraph
                  </summary>
                  <p className="mt-4 whitespace-pre-wrap text-base leading-relaxed text-ink">
                    {card.paragraph}
                  </p>
                </details>
                <button
                  type="button"
                  onClick={nextRound}
                  className="mt-6 rounded-full bg-ink px-5 py-3 text-sm tracking-wide text-cream transition hover:bg-ink/90 motion-reduce:transition-none"
                >
                  {round + 1 === total ? 'See your score' : 'Next round'}
                </button>
              </div>
            ) : null}
          </div>
        </>
      )}
    </section>
  )
}
