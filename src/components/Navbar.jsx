import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { nav } from '../site'

function Mark() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
      <rect width="28" height="28" rx="6" fill="#283B49" />
      <path d="M8 19.5h12" stroke="#B97865" strokeWidth="1.6" strokeLinecap="round" />
      <text
        x="14"
        y="16"
        textAnchor="middle"
        fill="#F6F1E9"
        fontFamily="Georgia, serif"
        fontSize="13"
      >
        W
      </text>
    </svg>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-sand bg-cream/95 backdrop-blur-md">
      <div className="h-[3px] bg-terra" />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 md:px-8">
        <NavLink to="/" className="flex items-center gap-3 text-ink" end>
          <Mark />
          <span className="font-display text-xl leading-none tracking-tight sm:text-[1.35rem]">
            <span className="sm:hidden">Who Pays</span>
            <span className="hidden sm:inline">Who Really Pays for AI?</span>
          </span>
        </NavLink>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `text-sm tracking-wide transition ${
                  isActive
                    ? 'text-ink underline decoration-terra decoration-2 underline-offset-[7px]'
                    : 'text-ink hover:underline hover:decoration-sand'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex h-11 items-center gap-2 px-1 text-sm tracking-wide text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
          <span className="flex flex-col gap-1.5" aria-hidden="true">
            <span className="block h-px w-5 bg-ink" />
            <span className="block h-px w-3 bg-terra" />
          </span>
        </button>
      </div>

      {open && (
        <nav id="site-menu" className="border-t border-sand px-5 py-4 lg:hidden" aria-label="Mobile">
          <ul className="mx-auto max-w-6xl space-y-1">
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `block py-2 font-display text-4xl tracking-tight ${
                      isActive ? 'text-ink underline decoration-terra decoration-2 underline-offset-4' : 'text-ink'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
