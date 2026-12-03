import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

export function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navbar />
      <div className="border-b border-sand">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-3 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ink md:px-8">
          <span>UC Berkeley Ethnic Studies</span>
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-terra" aria-hidden="true" />
            Field guide 01
          </span>
          <span>For high school readers</span>
        </div>
      </div>
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
