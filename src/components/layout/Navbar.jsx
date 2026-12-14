import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { NAV_LINKS } from '../../data/portfolioData'
import { scrollToSection } from '../../utils/scrollToSection'

/**
 * Top navigation bar with a top-right menu drawer that expands slowly
 * from the top-right corner and scrolls smoothly to sections on the Home page.
 */
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const { pathname } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (pathname !== '/') return undefined

    const sections = NAV_LINKS.map((item) => document.getElementById(item.sectionId)).filter(
      Boolean,
    )
    if (sections.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0 },
    )

    for (const section of sections) {
      observer.observe(section)
    }

    return () => observer.disconnect()
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const handleNavClick = (sectionId) => {
    setMenuOpen(false)
    setActiveSection(sectionId)
    if (pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } })
      return
    }
    scrollToSection(sectionId)
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-warm-offwhite text-civic-brown">
        <div className="flex w-full items-center justify-between px-4 py-3 sm:px-6">
          <a
            href="#home"
            onClick={(event) => {
              event.preventDefault()
              handleNavClick('home')
            }}
            aria-label="Nexhora Home"
            className="inline-flex items-center transition-opacity hover:opacity-85"
          >
            <img
              src="/images/nexhora-logo-light.png"
              alt="Nexhora — Where Creativity Meets Vision"
              className="h-12 w-auto sm:h-16"
            />
          </a>

          {/* Minimal two-line menu trigger button */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="top-right-menu-drawer"
            aria-label="Open navigation menu"
            className="group flex h-10 w-10 flex-col items-end justify-center gap-1.5 rounded-lg p-2 transition-colors hover:bg-saffron-orange cursor-pointer"
          >
            <span className="block h-0.5 w-6 bg-civic-brown transition-all duration-300 group-hover:w-6 group-hover:bg-pure-white" />
            <span className="block h-0.5 w-6 bg-civic-brown transition-all duration-300 group-hover:w-4 group-hover:bg-pure-white" />
          </button>
        </div>
      </header>

      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
        style={{
          transitionDelay: menuOpen ? '0ms' : '900ms',
          transitionDuration: menuOpen ? '900ms' : '750ms',
        }}
        className={`fixed inset-0 z-50 bg-civic-brown/45 transition-opacity ease-out ${
          menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Top-Right Radial Unfold Menu Drawer */}
      <aside
        id="top-right-menu-drawer"
        aria-label="Site Navigation"
        aria-hidden={!menuOpen}
        style={{
          clipPath: menuOpen
            ? 'circle(150% at calc(100% - 28px) 28px)'
            : 'circle(0% at calc(100% - 28px) 28px)',
          transitionProperty: 'clip-path',
          transitionDuration: menuOpen ? '1150ms' : '950ms',
          transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
          transitionDelay: menuOpen ? '0ms' : '820ms',
        }}
        className={`fixed top-3 right-3 bottom-3 z-50 flex w-[calc(100vw-1.5rem)] max-w-xl flex-col overflow-hidden rounded-2xl border border-soft-sand bg-warm-offwhite p-6 shadow-2xl sm:top-4 sm:right-5 sm:bottom-4 sm:p-8 ${
          menuOpen ? '' : 'pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={() => setMenuOpen(false)}
          tabIndex={menuOpen ? 0 : -1}
          aria-label="Close navigation menu"
          style={{ transitionDelay: menuOpen ? '400ms' : '580ms' }}
          className={`absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg text-charcoal-umber transition-all duration-500 hover:bg-pure-white hover:text-saffron-orange sm:top-5 sm:right-5 cursor-pointer ${
            menuOpen ? 'rotate-0 opacity-100' : 'rotate-90 opacity-0'
          }`}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-7 w-7">
            <path
              d="M6 6L18 18M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <nav className="flex flex-1 flex-col justify-between pr-10">
          {NAV_LINKS.map((item, index) => {
            const isActive =
              pathname === '/works'
                ? item.sectionId === 'projects'
                : activeSection === item.sectionId
            const delay = menuOpen
              ? `${380 + index * 150}ms`
              : `${(NAV_LINKS.length - 1 - index) * 130}ms`

            return (
              <div key={item.sectionId} className="overflow-hidden py-0.5">
                <div
                  style={{
                    transitionDelay: delay,
                    transitionDuration: menuOpen ? '700ms' : '500ms',
                    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  className={`transition-all ${
                    menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                  }`}
                >
                  <a
                    href={`#${item.sectionId}`}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={(event) => {
                      event.preventDefault()
                      handleNavClick(item.sectionId)
                    }}
                    className={`font-display inline-block text-[clamp(2.75rem,min(13.5svh,14vw),6.75rem)] leading-[0.88] tracking-tight uppercase transition-transform duration-300 hover:translate-x-3 ${
                      isActive
                        ? 'text-saffron-orange'
                        : 'text-civic-brown hover:text-warm-amber'
                    }`}
                  >
                    {item.label}
                  </a>
                </div>
              </div>
            )
          })}
        </nav>
      </aside>
    </>
  )
}

export default Navbar
