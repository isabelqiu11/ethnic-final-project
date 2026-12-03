import { useEffect, useState } from 'react'

const samples = [
  {
    label: 'Homework help',
    prompt: 'Explain photosynthesis in a way I can use for homework.',
    reply:
      'A real tutor-bot would start the lesson here and keep going. This reply stops on purpose. The speed is the trick: nothing on the screen shows the work, water, or electricity underneath.',
  },
  {
    label: 'Make an image',
    prompt: 'Make a picture of a rainy street at night.',
    reply:
      'A finished picture would pop into the window. This demo withholds it. An image still has to be computed, and someone may already have labeled thousands of pictures so the model could learn what “night” and “rain” look like.',
  },
  {
    label: 'Summarize the news',
    prompt: 'Summarize a news article for me in five bullets.',
    reply:
      'Five bullets would arrive almost at once. That polish can hide two kinds of work: people who prepared training text, and people paid to review what a model should refuse to say.',
  },
]

const layers = [
  {
    id: 'label',
    index: '01',
    title: 'Someone prepared the data',
    text: 'A model does not arrive already knowing homework, pictures, or the news. People label, sort, and check examples so it has material to learn from. Who they are, what they are paid, and what the contract says are research questions.',
    placeholder:
      'Research placeholder: add a source on data-labeling labor before naming a company, a country, or a wage.',
  },
  {
    id: 'review',
    index: '02',
    title: 'Someone reviews what it should not say',
    text: 'Filters depend on human review. Workers are paid to look at material the public is not supposed to see, including violent or sexual content. Describe that labor in general terms. Do not add graphic detail to this site.',
    placeholder:
      'Research placeholder: add a source on content moderation before describing any specific workplace.',
  },
  {
    id: 'power',
    index: '03',
    title: 'A building used electricity and water',
    text: 'The answer is produced in data centers: rooms of machines that draw power and often water for cooling. None of that appears in the chat window. The environmental cost is physical, even when the reply feels weightless.',
    placeholder:
      'Research placeholder: add a source before citing kilowatts, gallons, emissions, or a specific facility.',
  },
  {
    id: 'land',
    index: '04',
    title: 'The machines occupy land and come from mines',
    text: 'Servers sit on a chosen site, and the hardware is built from mined materials. Where the building goes, and who lives beside the power demand, is a political decision. That question is the door into environmental racism.',
    placeholder:
      'Research placeholder: add a source before naming a mine, a town, a health impact, or a siting vote.',
  },
]

function replyFor(text) {
  const sample = samples.find((item) => item.prompt === text)
  if (sample) return sample.reply
  return 'This is a simulated reply, not a live model. It stands in for the instant answer a chat window would give you — and for everything that answer refuses to itemize.'
}

function hintFor(text) {
  const value = text.toLowerCase()
  if (/\b(picture|image|photo|draw|drawing|rainy)\b/.test(value)) return 'label'
  if (/(summar|article|news)/.test(value)) return 'review'
  return 'power'
}

export function PromptReveal() {
  const [draft, setDraft] = useState('')
  const [prompt, setPrompt] = useState('')
  const [reply, setReply] = useState('')
  const [shown, setShown] = useState('')
  const [phase, setPhase] = useState('idle')
  const [revealed, setRevealed] = useState(false)
  const [openId, setOpenId] = useState(null)
  const [seen, setSeen] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    if (phase !== 'answering') return undefined

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setShown(reply)
      setPhase('answered')
      return undefined
    }

    let cancelled = false
    let index = 0
    const timer = window.setInterval(() => {
      if (cancelled) return
      index = Math.min(reply.length, index + 3)
      setShown(reply.slice(0, index))
      if (index >= reply.length) {
        window.clearInterval(timer)
        setPhase('answered')
      }
    }, 16)

    return () => {
      cancelled = true
      window.clearInterval(timer)
    }
  }, [phase, reply])

  function ask(text) {
    const clean = text.trim()
    if (!clean) {
      setError('Type a prompt, or choose one of the three samples.')
      return
    }
    setError('')
    setDraft(clean)
    setPrompt(clean)
    setReply(replyFor(clean))
    setShown('')
    setRevealed(false)
    setOpenId(null)
    setSeen([])
    setPhase('answering')
  }

  function toggleReveal() {
    if (!revealed && seen.length === 0) {
      const hint = hintFor(prompt)
      setOpenId(hint)
      setSeen([hint])
    }
    setRevealed((value) => !value)
  }

  function toggleLayer(id) {
    setOpenId((current) => (current === id ? null : id))
    setSeen((current) => (current.includes(id) ? current : [...current, id]))
  }

  const hint = hintFor(prompt)
  const ready = phase === 'answered'

  return (
    <div>
      <div className="rounded-[1.75rem] bg-sand p-5 shadow-[0_24px_50px_-36px_rgba(40,59,73,0.55)] md:p-10">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ink">
          Simulated chat · not a live model
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="self-center text-sm text-ink">Try one</span>
          {samples.map((sample) => (
            <button
              key={sample.label}
              type="button"
              className="rounded-full bg-cream px-3 py-1.5 text-sm text-ink ring-1 ring-ink/10 transition hover:ring-terra"
              onClick={() => ask(sample.prompt)}
            >
              {sample.label}
            </button>
          ))}
        </div>

        <form
          className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end"
          onSubmit={(event) => {
            event.preventDefault()
            ask(draft)
          }}
        >
          <div className="w-full">
            <label htmlFor="prompt" className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink">
              Your prompt
            </label>
            <input
              id="prompt"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ask something ordinary…"
              className="mt-2 w-full border-b border-ink/25 bg-transparent py-2 font-display text-2xl tracking-tight text-ink outline-none placeholder:text-ink/45 md:text-3xl"
            />
          </div>
          <button
            type="submit"
            className="h-12 shrink-0 rounded-full bg-ink px-6 text-sm tracking-wide text-cream transition hover:bg-ink/90 disabled:opacity-50"
            disabled={phase === 'answering'}
          >
            {phase === 'answering' ? 'Writing…' : 'Send'}
          </button>
        </form>
        {error && <p className="mt-3 text-sm text-ink">{error}</p>}

        {phase === 'idle' && (
          <p className="mt-8 max-w-xl text-sm leading-relaxed text-ink">
            Send a prompt. First you get the part a user sees. Then you can pull the screen
            back and look at the human labor and physical resources the reply depends on.
          </p>
        )}

        {phase !== 'idle' && (
          <div className="mt-8 border-t border-ink/15 pt-6" aria-live="polite">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink">You asked</p>
            <p className="mt-2 font-display text-2xl italic leading-snug tracking-tight text-ink">
              {prompt}
            </p>
            <p className="mt-6 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink">
              The screen said
            </p>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink">
              {shown}
              {phase === 'answering' && (
                <span className="ml-1 inline-block h-4 w-px translate-y-0.5 bg-terra" aria-hidden="true" />
              )}
            </p>
          </div>
        )}

        {ready && (
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              className="inline-flex h-12 items-center justify-center gap-3 rounded-full border border-ink px-5 text-sm tracking-wide text-ink transition hover:bg-ink hover:text-cream"
              aria-expanded={revealed}
              onClick={toggleReveal}
            >
              {revealed ? 'Close the hidden layers' : 'Pull back the screen'}
              <span aria-hidden="true">{revealed ? '↑' : '↓'}</span>
            </button>
            <p className="max-w-sm text-sm leading-relaxed text-ink">
              {revealed
                ? `${seen.length} of 4 layers opened. None of these lines is a finding yet.`
                : 'The reply looks finished. The bill is still offstage.'}
            </p>
          </div>
        )}
      </div>

      {ready && revealed && (
        <div className="mt-5">
          <ol className="space-y-3">
            {layers.map((layer, index) => {
              const open = openId === layer.id
              return (
                <li
                  key={layer.id}
                  className="rise"
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  <div
                    className={`rounded-2xl bg-cream px-4 py-4 ring-1 md:px-6 ${
                      open ? 'ring-terra' : 'ring-ink/15'
                    }`}
                  >
                    <button
                      type="button"
                      className="flex w-full items-start gap-4 text-left"
                      aria-expanded={open}
                      onClick={() => toggleLayer(layer.id)}
                    >
                      <span className="font-mono text-xs tracking-[0.14em] text-ink">{layer.index}</span>
                      <span className="flex-1">
                        <span className="block font-display text-2xl leading-tight tracking-tight text-ink">
                          {layer.title}
                        </span>
                        {layer.id === hint && (
                          <span className="mt-1 block text-xs uppercase tracking-[0.14em] text-ink">
                            Closest door for this prompt
                          </span>
                        )}
                      </span>
                      <span className="pt-1 text-sm text-ink">{open ? 'Close' : 'Open'}</span>
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="max-w-2xl pb-1 pl-9 pt-3">
                          <p className="text-sm leading-relaxed text-ink">{layer.text}</p>
                          <p className="mt-3 border-l-2 border-sage pl-3 text-sm leading-relaxed text-ink">
                            {layer.placeholder}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
          {seen.length === 4 && (
            <p className="rise mt-5 font-display text-2xl italic leading-snug text-ink">
              The prompt was never only a prompt. What you still need are sources.
            </p>
          )}
        </div>
      )}
    </div>
  )
}
