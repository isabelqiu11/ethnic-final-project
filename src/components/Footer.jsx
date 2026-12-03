import { Link } from 'react-router-dom'
import { nav } from '../site'

export function Footer() {
  return (
    <footer className="border-t border-sand">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="font-display text-2xl tracking-tight text-ink">Who Really Pays for AI?</p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-ink">
            UC Berkeley Ethnic Studies. Phase 1 is the front of the magazine. Research
            findings and citations are still empty on purpose.
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {nav.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className="text-ink underline-offset-4 hover:underline">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
