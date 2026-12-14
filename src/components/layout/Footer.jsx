import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { NAV_LINKS, PROFILE } from '../../data/portfolioData'
import { scrollToSection } from '../../utils/scrollToSection'
import { ArrowRightIcon } from '../common/Icons'
import AnimatedTitle from '../common/AnimatedTitle'
import Button from '../common/Button'

const CURRENT_YEAR = new Date().getFullYear()

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Behance', href: 'https://behance.net' },
  { label: 'Dribbble', href: 'https://dribbble.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
]

/**
 * Editorial footer styled strictly with Deep Civic Brown (#3E2723),
 * Charcoal Umber (#4E342E), Civic Saffron Orange (#E65100), and Pure White (#FFFFFF).
 */
function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const wordmarkContainerRef = useRef(null)
  const wordmarkRef = useRef(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const fitWordmark = () => {
      const container = wordmarkContainerRef.current
      const wordmark = wordmarkRef.current
      if (!container || !wordmark) return

      const availableWidth = container.clientWidth
      if (!availableWidth) return

      const refSize = 100
      wordmark.style.fontSize = `${refSize}px`
      const rect = wordmark.getBoundingClientRect()
      if (rect.width > 0) {
        wordmark.style.fontSize = `${(refSize * availableWidth) / rect.width}px`
      }
    }

    fitWordmark()
    document.fonts?.ready?.then(fitWordmark)
    window.addEventListener('resize', fitWordmark)
    return () => window.removeEventListener('resize', fitWordmark)
  }, [])

  const handleSectionClick = (sectionId) => {
    if (pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } })
      return
    }
    scrollToSection(sectionId)
  }

  const handleNewsletterSubmit = (event) => {
    event.preventDefault()
    if (!newsletterEmail.trim()) return
    setSubscribed(true)
    setNewsletterEmail('')
  }

  return (
    <footer className="w-full bg-warm-offwhite px-3 pb-4 sm:px-6 sm:pb-6">
      <div className="w-full overflow-hidden rounded-3xl bg-civic-brown px-6 pt-14 pb-8 text-pure-white sm:px-10 lg:px-14 lg:pt-20">
        {/* Top CTA Banner */}
        <div className="flex flex-col justify-between gap-8 border-b border-charcoal-umber pb-12 lg:flex-row lg:items-end">
          <div className="space-y-4">
            <p className="font-mono text-xs font-semibold tracking-widest text-soft-sand uppercase">
              LET&apos;S TALK
            </p>

            <AnimatedTitle
              line1="Have a project in mind?"
              line2="Let's make it memorable."
              className="font-display text-5xl leading-[0.96] tracking-wide text-pure-white uppercase sm:text-6xl lg:text-[4.25rem]"
            />
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <Button
              href="#contact"
              variant="accent"
              onClick={(event) => {
                event.preventDefault()
                handleSectionClick('contact')
              }}
            >
              Start a project
            </Button>

            <a
              href={`mailto:${PROFILE.email}`}
              className="text-sm font-medium text-warm-offwhite transition-colors hover:text-warm-amber"
            >
              {PROFILE.email}
            </a>
          </div>
        </div>

        {/* Middle 4-Column Grid */}
        <div className="grid gap-10 py-12 lg:grid-cols-12">
          {/* Brand + Monthly Studio Notes */}
          <div className="space-y-4 lg:col-span-5">
            <a
              href="#home"
              onClick={(event) => {
                event.preventDefault()
                handleSectionClick('home')
              }}
              aria-label="Nexhora Home"
              className="inline-flex items-center transition-opacity hover:opacity-85"
            >
              <img
                src="/images/nexhora-logo.png"
                alt="Nexhora — Where Creativity Meets Vision"
                className="h-20 w-auto sm:h-24 lg:h-28"
              />
            </a>

            <p className="max-w-xs text-xs leading-relaxed text-soft-sand">
              A creative studio turning brands into heroes across strategy, design, and React
              engineering.
            </p>

            <div className="pt-3">
              <p className="text-xs font-semibold text-pure-white">Studio notes, once a month</p>
              {subscribed ? (
                <p className="mt-2.5 text-xs font-medium text-warm-amber">
                  Thanks for subscribing — talk soon.
                </p>
              ) : (
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="mt-2.5 flex max-w-xs items-center rounded-full border border-charcoal-umber bg-charcoal-umber p-1 pl-4"
                >
                  <label htmlFor="footer-newsletter" className="sr-only">
                    Your email address
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(event) => setNewsletterEmail(event.target.value)}
                    placeholder="Your email address"
                    className="w-full bg-transparent text-xs text-pure-white placeholder:text-soft-sand focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to studio notes"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-saffron-orange text-pure-white transition-colors hover:bg-warm-amber cursor-pointer"
                  >
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="space-y-3 lg:col-span-2">
            <p className="font-mono text-xs font-semibold tracking-widest text-soft-sand uppercase">
              NAVIGATION
            </p>
            <ul className="space-y-2">
              {NAV_LINKS.map((item) => (
                <li key={item.sectionId}>
                  <a
                    href={`#${item.sectionId}`}
                    onClick={(event) => {
                      event.preventDefault()
                      handleSectionClick(item.sectionId)
                    }}
                    className="text-sm font-medium text-warm-offwhite transition-colors hover:text-warm-amber"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  to="/works"
                  className="text-sm font-medium text-warm-offwhite transition-colors hover:text-warm-amber"
                >
                  All Works
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Column */}
          <div className="space-y-3 lg:col-span-2">
            <p className="font-mono text-xs font-semibold tracking-widest text-soft-sand uppercase">
              SOCIAL
            </p>
            <ul className="space-y-2">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-warm-offwhite transition-colors hover:text-warm-amber"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Info Column */}
          <div className="space-y-3 lg:col-span-3">
            <p className="font-mono text-xs font-semibold tracking-widest text-soft-sand uppercase">
              STUDIO
            </p>
            <div className="space-y-2 text-sm text-warm-offwhite">
              <p>{PROFILE.brandName} Creative Studio</p>
              <p>{PROFILE.location}</p>
              <p>+91 98765 43210</p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-block transition-colors hover:text-warm-amber"
              >
                {PROFILE.email}
              </a>
            </div>
          </div>
        </div>

        {/* Giant Edge-to-Edge Uppercase Brand Wordmark */}
        <div
          ref={wordmarkContainerRef}
          className="w-full py-4 text-center select-none"
          aria-hidden="true"
        >
          <p
            ref={wordmarkRef}
            className="font-display inline-block text-[24vw] leading-[0.84] tracking-[0.02em] whitespace-nowrap text-charcoal-umber uppercase"
          >
            {PROFILE.brandName.toUpperCase()}
          </p>
        </div>

        {/* Bottom Legal / Copyright Bar */}
        <div className="mt-6 flex flex-col justify-between gap-4 border-t border-charcoal-umber pt-6 text-xs text-soft-sand sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} {PROFILE.brandName}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#home"
              onClick={(event) => {
                event.preventDefault()
                handleSectionClick('home')
              }}
              className="transition-colors hover:text-warm-amber"
            >
              Back to top
            </a>
            <Link to="/works" className="transition-colors hover:text-warm-amber">
              Works
            </Link>
            <a
              href="#faqs"
              onClick={(event) => {
                event.preventDefault()
                handleSectionClick('faqs')
              }}
              className="transition-colors hover:text-warm-amber"
            >
              FAQs
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
