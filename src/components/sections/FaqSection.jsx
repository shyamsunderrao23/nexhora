import { useState } from 'react'
import { FAQS_DATA } from '../../data/portfolioData'
import AnimatedTitle from '../common/AnimatedTitle'

/**
 * Interactive FAQ accordion section spanning full edge-to-edge width.
 */
function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null)

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  return (
    <section
      id="faqs"
      className="w-full scroll-mt-16 bg-warm-offwhite px-3 pt-4 pb-16 sm:px-6 lg:pb-24"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left Heading */}
        <div className="lg:col-span-5">
          <AnimatedTitle
            line1={FAQS_DATA.titleTop}
            line2={FAQS_DATA.titleBottom}
          />
        </div>

        {/* Right Accordion List */}
        <div className="divide-y divide-soft-sand border-b border-soft-sand lg:col-span-7">
          {FAQS_DATA.items.map((item, index) => {
            const isOpen = openIndex === index

            return (
              <div key={item.question} className="py-1">
                <button
                  type="button"
                  onClick={() => handleToggle(index)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-6 py-4 text-left cursor-pointer"
                >
                  <span
                    className={`text-base font-medium transition-colors sm:text-lg ${
                      isOpen
                        ? 'text-saffron-orange'
                        : 'text-civic-brown group-hover:text-saffron-orange'
                    }`}
                  >
                    {item.question}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center text-xl leading-none font-normal transition-transform duration-300 ${
                      isOpen
                        ? 'rotate-45 text-saffron-orange'
                        : 'text-civic-brown group-hover:text-saffron-orange'
                    }`}
                  >
                    +
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] pb-4 opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl text-sm leading-relaxed text-charcoal-umber">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FaqSection
