import { useState } from 'react'
import { OUR_PROCESS_DATA, PROFILE } from '../../data/portfolioData'
import AnimatedTitle from '../common/AnimatedTitle'

/**
 * Interactive "Our Process" expandable showcase cards matching the reference layout.
 */
function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section
      id="our-process"
      className="w-full scroll-mt-16 bg-pure-black px-3 pt-4 pb-16 sm:px-6 lg:pb-24"
    >
      <div className="w-full space-y-10 pt-6">
        {/* Header Row with Eyebrow above Title and Divider below */}
        <div className="space-y-4 border-b border-pure-white/20 pb-8">
          <p className="font-display text-2xl tracking-wide text-pure-white/75 uppercase sm:text-3xl">
            {OUR_PROCESS_DATA.eyebrow}
          </p>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <AnimatedTitle
              line1={OUR_PROCESS_DATA.titleTop}
              line2={OUR_PROCESS_DATA.titleBottom}
            />

            <p className="max-w-sm text-sm leading-relaxed text-pure-white/75 sm:text-right">
              {OUR_PROCESS_DATA.subtitle}
            </p>
          </div>
        </div>

        {/* Interactive 3-Card Accordion Row + Bottom Progress Bars */}
        <div className="space-y-3">
          <div className="flex flex-col gap-4 lg:flex-row">
            {OUR_PROCESS_DATA.steps.map((step, index) => {
              const isActive = index === activeIndex

              return (
                <button
                  key={step.number}
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  className={`group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-3xl border text-left transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:min-h-[430px] cursor-pointer ${
                    isActive
                      ? 'border-saffron-orange bg-pure-black text-pure-white lg:flex-[2.2]'
                      : 'border-pure-white bg-pure-white text-pure-black hover:border-saffron-orange lg:flex-1'
                  }`}
                >
                  {/* Active Expanded Image Layer (kept mounted for smooth cross-fade & zoom) */}
                  <div
                    className={`pointer-events-none absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                    }`}
                  >
                    <img
                      src={step.image}
                      alt={`${step.titleTop} ${step.titleBottom}`}
                      className="h-full w-full object-cover opacity-55"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-pure-black via-pure-black/55 to-pure-black/35"
                    />
                    <span
                      aria-hidden="true"
                      className="font-display pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[18vw] leading-none tracking-tight text-pure-white/10 uppercase select-none lg:text-[9.5rem]"
                    >
                      {PROFILE.brandName}
                    </span>

                    <div className="relative z-10 flex h-full w-full flex-col justify-end p-6 sm:p-8">
                      <div
                        className={`flex items-end justify-between gap-4 transition-all duration-500 ease-out ${
                          isActive ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                        }`}
                      >
                        <div>
                          <p className="text-xs font-medium text-pure-white/80">{step.label}</p>
                          <h3 className="mt-1.5 text-2xl leading-tight font-semibold text-pure-white sm:text-3xl">
                            {step.titleTop}
                            <br />
                            {step.titleBottom}
                          </h3>
                        </div>

                        <span className="text-5xl leading-none font-bold tracking-tight text-pure-white sm:text-6xl">
                          {step.number}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Collapsed Card Layer */}
                  <div
                    className={`relative z-10 flex h-full w-full flex-1 flex-col justify-between p-6 transition-opacity duration-400 sm:p-7 ${
                      isActive ? 'pointer-events-none opacity-0' : 'opacity-100'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-medium text-pure-black/70">{step.label}</p>
                      <h3 className="mt-2 text-xl leading-snug font-semibold text-pure-black transition-colors group-hover:text-saffron-orange sm:text-2xl">
                        {step.titleTop}
                        <br />
                        {step.titleBottom}
                      </h3>
                    </div>

                    <div className="flex justify-end">
                      <span className="text-5xl leading-none font-bold tracking-tight text-pure-black/25 transition-colors group-hover:text-saffron-orange sm:text-6xl">
                        {step.number}
                      </span>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Matching 3-segment indicator line below cards */}
          <div className="hidden gap-4 lg:flex" aria-hidden="true">
            {OUR_PROCESS_DATA.steps.map((step, index) => {
              const isActive = index === activeIndex
              return (
                <div
                  key={step.number}
                  className={`h-0.5 rounded-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? 'flex-[2.2] bg-saffron-orange' : 'flex-1 bg-pure-white/25'
                  }`}
                />
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProcessSection
