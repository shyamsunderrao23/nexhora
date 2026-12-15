import { useEffect, useRef, useState } from 'react'
import { ABOUT_DATA } from '../../data/portfolioData'
import { scrollToSection } from '../../utils/scrollToSection'
import AnimatedTitle from '../common/AnimatedTitle'
import Button from '../common/Button'

const FACT_COUNT_DURATION_MS = 2200
const FACT_TAB_DURATION_MS = 4200

function SocialIconButton({ label, href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-pure-white/25 bg-pure-black text-pure-white transition-colors hover:border-saffron-orange hover:bg-saffron-orange hover:text-pure-white"
    >
      {children}
    </a>
  )
}

/**
 * Three-section About Us experience (used on Home single-page flow and /about).
 */
function AboutSection({ isStandalone = false }) {
  const [factIndex, setFactIndex] = useState(0)
  const [hasEnteredFacts, setHasEnteredFacts] = useState(false)
  const [displayCount, setDisplayCount] = useState(0)
  const [partnerDisplayCount, setPartnerDisplayCount] = useState(0)
  const factCardRef = useRef(null)
  const activeFact = ABOUT_DATA.facts[factIndex]

  useEffect(() => {
    if (!hasEnteredFacts) return undefined

    const target = ABOUT_DATA.partnerTarget
    const startTime = performance.now()
    let rafId = 0

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / FACT_COUNT_DURATION_MS)
      const eased = 1 - Math.pow(1 - progress, 3)
      setPartnerDisplayCount(Math.round(target * eased))

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step)
      }
    }

    rafId = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(rafId)
  }, [hasEnteredFacts])

  useEffect(() => {
    const card = factCardRef.current
    if (!card) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEnteredFacts(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(card)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!hasEnteredFacts) return undefined

    const target = ABOUT_DATA.facts[factIndex].target
    const startTime = performance.now()
    let rafId = 0

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / FACT_COUNT_DURATION_MS)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayCount(Math.round(target * eased))

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step)
      }
    }

    rafId = window.requestAnimationFrame(step)

    const nextTimer = window.setTimeout(() => {
      setDisplayCount(0)
      setFactIndex((prev) => (prev + 1) % ABOUT_DATA.facts.length)
    }, FACT_TAB_DURATION_MS)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.clearTimeout(nextTimer)
    }
  }, [factIndex, hasEnteredFacts])

  const handleSelectFact = (idx) => {
    setHasEnteredFacts(true)
    setDisplayCount(0)
    setFactIndex(idx)
  }

  return (
    <div id="about" className="w-full scroll-mt-16 bg-pure-black">
      <div className="w-full space-y-16 px-3 py-10 sm:px-6 lg:space-y-20 lg:py-14">
        {/* Section 1: Meet the Minds Behind the Work */}
        <section className="space-y-8">
          <div className="flex flex-col justify-between gap-6 border-b border-pure-white/20 pb-8 sm:flex-row sm:items-start">
            <AnimatedTitle
              as={isStandalone ? 'h1' : 'h2'}
              line1={ABOUT_DATA.headingLine1}
              line2={ABOUT_DATA.headingLine2}
            />

            <div className="flex items-center gap-2.5">
              <SocialIconButton label="Instagram" href="https://instagram.com">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5 sm:h-6 sm:w-6">
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                    stroke="currentColor"
                    strokeWidth="1.9"
                  />
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.9" />
                  <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
                </svg>
              </SocialIconButton>
              <SocialIconButton label="WhatsApp" href="https://wa.me/919876543210">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5 sm:h-6 sm:w-6">
                  <path
                    d="M20.5 11.7A8.5 8.5 0 0 1 7.8 19.1L3.5 20.5L4.9 16.3A8.5 8.5 0 1 1 20.5 11.7Z"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9.4 8.9C9.1 8.9 8.8 9.2 8.7 9.6C8.5 10.2 8.7 11.4 9.7 12.6C10.8 13.8 12.2 14.5 13.2 14.7C13.7 14.8 14.2 14.6 14.6 14.2C14.9 13.9 15 13.5 14.9 13.3C14.8 13.1 14 12.7 13.7 12.6C13.4 12.5 13.2 12.8 13 13C12.8 13.2 12.5 13.2 12.2 13C11.7 12.7 11.1 12.1 10.7 11.5C10.5 11.2 10.6 10.9 10.8 10.7C11 10.5 11.1 10.2 11 9.9C10.9 9.6 10.4 8.9 10.1 8.9H9.4Z"
                    fill="currentColor"
                  />
                </svg>
              </SocialIconButton>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left Featured Visual — matches exact right column height on desktop */}
            <div className="relative overflow-hidden rounded-2xl border border-pure-white/20 bg-pure-black lg:col-span-5">
              <img
                src="/images/about-hero.jpg"
                alt="Minimalist studio showcase representing speed and craft"
                className="h-[340px] w-full object-cover sm:h-[420px] lg:absolute lg:inset-0 lg:h-full"
              />
            </div>

            {/* Right Editorial Intro & Bento Metrics */}
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="space-y-4">
                <p className="text-justify indent-10 text-xl leading-snug font-medium tracking-tight text-pure-white sm:indent-16 sm:text-2xl">
                  {ABOUT_DATA.intro}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {ABOUT_DATA.pillars.map((pillar) => (
                    <span
                      key={pillar}
                      className="rounded-full border border-pure-white/20 bg-pure-black px-3.5 py-1 text-xs font-medium text-pure-white/85"
                    >
                      {pillar}
                    </span>
                  ))}
                </div>
              </div>

              {/* Team Avatar Strip */}
              <div className="flex flex-wrap items-center justify-end gap-4 border-t border-pure-white/15 pt-5">
                <div className="flex items-center -space-x-2">
                  {ABOUT_DATA.team.map((member) => (
                    <img
                      key={member.name}
                      src={member.image}
                      alt={member.name}
                      className="h-9 w-9 rounded-full border-2 border-pure-black object-cover"
                    />
                  ))}
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-pure-black bg-saffron-orange text-xs font-bold text-pure-white">
                    12
                  </span>
                </div>
              </div>

              {/* Bottom 2-Card Bento Row */}
              <div className="mt-auto grid gap-4 sm:grid-cols-2">
                {/* Trusted Partners Card — Crisp Pure White Surface */}
                <div className="flex flex-col justify-between rounded-2xl border border-pure-white bg-pure-white p-6">
                  <div>
                    <p className="text-4xl font-bold tracking-tight tabular-nums text-pure-black">
                      {partnerDisplayCount}
                      {ABOUT_DATA.partnerSuffix}
                    </p>
                    <p className="mt-1 text-xs font-medium text-pure-black/75">
                      {ABOUT_DATA.partnerLabel}
                    </p>

                    <div className="mt-6 grid grid-cols-3 gap-x-3 gap-y-3 border-t border-pure-black/15 pt-4">
                      {ABOUT_DATA.partners.map((partner) => (
                        <span
                          key={partner}
                          className="truncate text-xs font-semibold tracking-wide text-pure-black/80"
                        >
                          {partner}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Button
                    href="#contact"
                    fullWidth
                    onClick={(event) => {
                      event.preventDefault()
                      scrollToSection('contact')
                    }}
                    className="mt-6"
                  >
                    Start a Project
                  </Button>
                </div>

                {/* Interactive Auto-Counting & Auto-Advancing Fact Card */}
                <div
                  ref={factCardRef}
                  className="flex min-h-[260px] flex-col justify-between rounded-2xl border border-pure-white/20 bg-pure-black p-6 text-pure-white"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-medium">
                      <span className="text-pure-white/85">Nexhora Fact</span>
                      <span className="font-mono text-warm-amber">{activeFact.code}</span>
                    </div>

                    <div
                      role="tablist"
                      aria-label="Studio facts"
                      className="mt-3 grid grid-cols-4 gap-1.5"
                    >
                      {ABOUT_DATA.facts.map((fact, idx) => {
                        const isActive = idx === factIndex
                        const isCompleted = idx < factIndex
                        return (
                          <button
                            key={fact.code}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            aria-label={`Show fact ${fact.code}`}
                            onClick={() => handleSelectFact(idx)}
                            className="relative h-1.5 overflow-hidden rounded-full bg-pure-white/20 transition-colors hover:bg-warm-amber cursor-pointer"
                          >
                            {isCompleted && (
                              <span className="block h-full w-full rounded-full bg-saffron-orange" />
                            )}
                            {isActive && hasEnteredFacts && (
                              <span
                                key={`${factIndex}-${hasEnteredFacts}`}
                                className="animate-fact-progress block h-full w-full rounded-full bg-saffron-orange"
                              />
                            )}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="mt-10">
                    <p className="text-4xl font-bold tracking-tight tabular-nums text-pure-white sm:text-5xl">
                      {displayCount}
                      {activeFact.suffix}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-pure-white/75">
                      {activeFact.caption}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Why Choose Us Black & White Frame */}
        <section
          id="why-choose-us"
          className="scroll-mt-20 rounded-3xl border border-pure-white/20 bg-pure-black p-7 text-pure-white sm:p-10 lg:p-12"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Intro & Brand Book Visual */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div>
                <p className="font-display text-2xl tracking-wide text-pure-white/70 uppercase sm:text-3xl">
                  {ABOUT_DATA.whyChooseEyebrow}
                </p>

                <AnimatedTitle
                  line1={ABOUT_DATA.whyChooseTitleTop}
                  line2={ABOUT_DATA.whyChooseTitleAccent}
                  className="font-display mt-3 text-4xl leading-[0.98] tracking-wide text-pure-white uppercase sm:text-5xl lg:text-6xl"
                />

                <p className="mt-4 max-w-sm text-sm leading-relaxed text-pure-white/75">
                  {ABOUT_DATA.whyChooseCopy}
                </p>

                <Button
                  href="#contact"
                  variant="accent"
                  onClick={(event) => {
                    event.preventDefault()
                    scrollToSection('contact')
                  }}
                  className="mt-6"
                >
                  Start a project
                </Button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-pure-white/20 bg-pure-black">
                <img
                  src="/images/about-brandbook.jpg"
                  alt="Editorial typography and color system book"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            {/* Right Numbered Reasons Rows */}
            <div className="divide-y divide-pure-white/15 border-y border-pure-white/15 lg:col-span-7">
              {ABOUT_DATA.whyChooseItems.map((item) => (
                <div
                  key={item.number}
                  className="group flex items-start gap-6 py-7 transition-colors sm:gap-10"
                >
                  <span className="mt-2 font-mono text-xs font-semibold text-warm-amber">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="text-2xl font-medium tracking-tight text-pure-white transition-colors group-hover:text-warm-amber sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-pure-white/75">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: People Behind Creativity */}
        <section className="space-y-8 pb-6">
          <div className="flex flex-col justify-between gap-4 border-b border-pure-white/20 pb-8 sm:flex-row sm:items-end">
            <AnimatedTitle
              line1={ABOUT_DATA.teamTitleTop}
              line2={ABOUT_DATA.teamTitleBottom}
            />
            <p className="max-w-xs text-sm leading-relaxed text-pure-white/75 sm:text-right">
              {ABOUT_DATA.teamSubtitle}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT_DATA.team.map((member) => (
              <article key={member.name} className="group">
                <div className="aspect-[3/4] overflow-hidden rounded-2xl border border-pure-white/20 bg-pure-black">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-3.5 text-base font-bold text-pure-white">{member.name}</h3>
                <p className="text-sm text-pure-white/70">{member.role}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default AboutSection
