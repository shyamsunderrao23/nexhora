import { useState } from 'react'
import { FEEDBACK_DATA } from '../../data/portfolioData'
import AnimatedTitle from '../common/AnimatedTitle'
import { ArrowLeftIcon, ArrowRightIcon } from '../common/Icons'

/**
 * "Feedback that matters" black & white testimonial carousel
 * with smooth horizontal sliding track.
 */
function FeedbackSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const total = FEEDBACK_DATA.testimonials.length

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total)
  }

  return (
    <section
      id="feedback"
      className="w-full scroll-mt-16 bg-pure-black px-3 pt-4 pb-16 sm:px-6 lg:pb-24"
    >
      <div className="w-full rounded-3xl border border-pure-white/20 bg-pure-black p-7 text-pure-white sm:p-10 lg:p-14">
        {/* Top Header Row */}
        <div className="flex flex-col justify-between gap-4 border-b border-pure-white/15 pb-8 sm:flex-row sm:items-end">
          <AnimatedTitle
            line1={FEEDBACK_DATA.titleTop}
            line2={FEEDBACK_DATA.titleBottom}
            className="font-display text-5xl leading-[0.96] tracking-wide text-pure-white uppercase sm:text-6xl lg:text-[4.25rem]"
          />

          <p className="text-sm leading-relaxed text-pure-white/75 sm:text-right">
            {FEEDBACK_DATA.subtitleTop}
            <br />
            {FEEDBACK_DATA.subtitleBottom}
          </p>
        </div>

        {/* Smooth Sliding Carousel Track */}
        <div className="overflow-hidden pt-10">
          <div
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            {FEEDBACK_DATA.testimonials.map((item, index) => {
              const isActive = index === activeIndex
              return (
                <div
                  key={item.author}
                  aria-hidden={!isActive}
                  className={`grid w-full shrink-0 gap-10 transition-opacity duration-500 lg:grid-cols-12 lg:items-center lg:gap-14 ${
                    isActive ? 'opacity-100' : 'opacity-30'
                  }`}
                >
                  {/* Left Portrait */}
                  <div className="lg:col-span-4">
                    <div className="aspect-[4/4.4] overflow-hidden rounded-2xl border border-pure-white/20 bg-pure-black">
                      <img
                        src={item.image}
                        alt={item.author}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Right Quote & Author */}
                  <div className="space-y-6 lg:col-span-8">
                    <p className="text-base font-medium text-warm-amber sm:text-lg">
                      {FEEDBACK_DATA.eyebrow}
                    </p>

                    <blockquote className="text-xl leading-snug font-semibold tracking-tight text-pure-white sm:text-2xl lg:text-[1.65rem]">
                      {item.quote}
                    </blockquote>

                    <div className="pt-2">
                      <p className="text-sm font-bold tracking-wider text-pure-white uppercase">
                        {item.author}
                      </p>
                      <p className="mt-0.5 text-xs text-pure-white/70">{item.role}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Fixed Bottom Controls aligned with Right Column */}
        <div className="grid pt-6 lg:grid-cols-12 lg:gap-14">
          <div className="flex items-center justify-between gap-4 lg:col-span-8 lg:col-start-5">
            <span className="font-mono text-xs font-semibold tabular-nums text-pure-white/70">
              0{activeIndex + 1} / 0{total}
            </span>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-pure-white text-pure-black transition-colors hover:bg-saffron-orange hover:text-pure-white cursor-pointer"
              >
                <ArrowLeftIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-pure-white text-pure-black transition-colors hover:bg-saffron-orange hover:text-pure-white cursor-pointer"
              >
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeedbackSection
