import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import AboutSection from '../components/sections/AboutSection'
import ContactSection from '../components/sections/ContactSection'
import FaqSection from '../components/sections/FaqSection'
import FeedbackSection from '../components/sections/FeedbackSection'
import HowWeWorkSection from '../components/sections/HowWeWorkSection'
import MetricsSection from '../components/sections/MetricsSection'
import ProcessSection from '../components/sections/ProcessSection'
import QuoteSection from '../components/sections/QuoteSection'
import ServicesSection from '../components/sections/ServicesSection'
import WorkSection from '../components/sections/WorkSection'
import { scrollToSection } from '../utils/scrollToSection'

const HERO_LETTERS = ['H', 'E', 'R', 'O', 'E', 'S']

function HomePage() {
  const sectionRef = useRef(null)
  const containerRef = useRef(null)
  const topLineRef = useRef(null)
  const heroWordRef = useRef(null)
  const [heroReady, setHeroReady] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const targetId = location.state?.scrollTo
    if (!targetId) return

    const timer = window.setTimeout(() => {
      scrollToSection(targetId)
    }, 60)
    return () => window.clearTimeout(timer)
  }, [location.state])

  useEffect(() => {
    const fitHeroWord = () => {
      const section = sectionRef.current
      const container = containerRef.current
      const topLine = topLineRef.current
      const word = heroWordRef.current
      if (!section || !container || !topLine || !word) return

      const availableWidth = container.clientWidth
      if (!availableWidth) return

      // Measure at a fixed reference size so the word fills 100% left-to-right accurately
      const refSize = 100
      word.style.fontSize = `${refSize}px`
      const rect = word.getBoundingClientRect()
      if (rect.width <= 0) return

      let targetSize = (refSize * availableWidth) / rect.width

      // Ensure zero vertical clipping inside the initial viewport hero
      const availableHeight = section.clientHeight - topLine.offsetHeight - 40
      if (availableHeight > 0) {
        const heightRatio = rect.height / refSize
        const maxFontByHeight = availableHeight / heightRatio
        if (targetSize > maxFontByHeight) {
          targetSize = maxFontByHeight
        }
      }

      word.style.fontSize = `${targetSize}px`
    }

    let cancelled = false

    const startAfterFit = () => {
      fitHeroWord()
      if (!cancelled) {
        setHeroReady(true)
      }
    }

    fitHeroWord()
    const fallbackTimer = window.setTimeout(startAfterFit, 300)
    document.fonts?.ready?.then(() => {
      window.clearTimeout(fallbackTimer)
      startAfterFit()
    })

    window.addEventListener('resize', fitHeroWord)
    return () => {
      cancelled = true
      window.clearTimeout(fallbackTimer)
      window.removeEventListener('resize', fitHeroWord)
    }
  }, [])

  return (
    <div className="bg-warm-offwhite">
      {/* Section 1: Above-the-Fold Poster Hero */}
      <section
        id="home"
        ref={sectionRef}
        className="flex h-[calc(100svh-88px)] min-h-[520px] w-full items-center justify-center overflow-hidden bg-warm-offwhite px-3 py-2 sm:px-6"
      >
        <div
          ref={containerRef}
          className="flex w-full flex-col items-stretch justify-center select-none"
        >
          {/* Top Line — each word enters one by one slowly */}
          <p
            ref={topLineRef}
            className="font-display relative z-10 mx-auto flex w-[96%] flex-nowrap items-center justify-between whitespace-nowrap text-[9.7vw] leading-[0.94] tracking-[0.01em] text-civic-brown uppercase sm:w-[95%]"
          >
            <span
              style={{ animationDelay: '100ms' }}
              className={`inline-block ${heroReady ? 'animate-word-reveal' : 'opacity-0'}`}
            >
              WE
            </span>

            <span className="relative inline-block px-[0.12em]">
              <span
                style={{ animationDelay: '320ms' }}
                className={`relative z-10 inline-block ${
                  heroReady ? 'animate-word-reveal' : 'opacity-0'
                }`}
              >
                TURN
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 260 150"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -inset-x-[14%] -inset-y-[22%] z-20 h-[144%] w-[128%] text-civic-brown"
              >
                <path
                  pathLength={100}
                  d="M142 18 C64 8, 12 42, 14 82 C16 122, 68 140, 140 136 C210 132, 248 100, 244 64 C240 28, 186 12, 102 18 C58 22, 26 42, 22 68"
                  stroke="currentColor"
                  strokeWidth="7"
                  strokeLinecap="round"
                  className={heroReady ? 'animate-circle-sketch' : 'opacity-0'}
                />
                <path
                  pathLength={100}
                  d="M96 14 C150 10, 206 24, 228 46"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className={heroReady ? 'animate-circle-sketch' : 'opacity-0'}
                />
              </svg>
            </span>

            <span className="relative inline-block">
              <span
                style={{ animationDelay: '540ms' }}
                className={`relative z-10 inline-block ${
                  heroReady ? 'animate-word-reveal' : 'opacity-0'
                }`}
              >
                BRANDS
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 360 28"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -right-[4%] -bottom-[10%] -left-[2%] z-20 h-[0.22em] w-[106%] text-civic-brown"
              >
                <path
                  pathLength={100}
                  d="M6 18 Q 175 6, 354 14"
                  stroke="currentColor"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  className={heroReady ? 'animate-underline-sketch' : 'opacity-0'}
                />
                <path
                  pathLength={100}
                  d="M28 22 Q 185 11, 336 17"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className={heroReady ? 'animate-underline-sketch' : 'opacity-0'}
                />
              </svg>
            </span>

            <span
              style={{ animationDelay: '760ms' }}
              className={`inline-block ${heroReady ? 'animate-word-reveal' : 'opacity-0'}`}
            >
              INTO
            </span>
          </p>

          {/* Giant Edge-to-Edge Accent Word — animates letter by letter */}
          <h1 className="relative z-0 mt-4 w-full overflow-visible text-center sm:mt-6">
            <span
              ref={heroWordRef}
              aria-label="HEROES"
              className="font-display inline-flex items-baseline justify-center text-[30vw] leading-[0.84] tracking-[-0.01em] whitespace-nowrap text-saffron-orange uppercase [text-shadow:0_0_28px_rgba(245,124,0,0.28)]"
            >
              {HERO_LETTERS.map((letter, index) => (
                <span
                  key={`${letter}-${index}`}
                  aria-hidden="true"
                  style={{ animationDelay: `${1250 + index * 130}ms` }}
                  className={`inline-block ${heroReady ? 'animate-letter-reveal' : 'opacity-0'}`}
                >
                  {letter}
                </span>
              ))}
            </span>
          </h1>
        </div>
      </section>

      {/* Section 2: About Us Continuation */}
      <AboutSection />

      {/* Section 3: Work That Inspires */}
      <WorkSection />

      {/* Section 4: How We Work */}
      <HowWeWorkSection />

      {/* Section 5: Services */}
      <ServicesSection />

      {/* Section 6: Our Process */}
      <ProcessSection />

      {/* Section 7: Feedback */}
      <FeedbackSection />

      {/* Section 8: Metrics Strip */}
      <MetricsSection />

      {/* Section 9: FAQs */}
      <FaqSection />

      {/* Section 10: Contact Us */}
      <ContactSection />

      {/* Section 11: Studio Quote */}
      <QuoteSection />
    </div>
  )
}

export default HomePage
