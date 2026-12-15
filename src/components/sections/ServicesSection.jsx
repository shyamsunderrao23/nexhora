import { SERVICES_SHOWCASE_DATA } from '../../data/portfolioData'
import { scrollToSection } from '../../utils/scrollToSection'
import Button from '../common/Button'
import EditorialSectionHeader from '../common/EditorialSectionHeader'

/**
 * Stacked numbered Services cards matching the editorial card showcase layout.
 */
function ServicesSection() {
  return (
    <section
      id="services"
      className="w-full scroll-mt-16 bg-pure-black px-3 pt-4 pb-16 sm:px-6 lg:pb-24"
    >
      <div className="w-full space-y-8 pt-6">
        <EditorialSectionHeader
          titleTop="Services that"
          titleBottom="deliver"
          subtitleTop="Thoughtful strategy,"
          subtitleBottom="design and engineering."
        />

        <div className="space-y-6">
          {SERVICES_SHOWCASE_DATA.map((service) => (
            <article
              key={service.number}
              className="group rounded-3xl border border-pure-white bg-pure-white p-6 transition-colors hover:border-saffron-orange sm:p-8 lg:p-10"
            >
              <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
                {/* Large Left Index Number */}
                <div className="lg:col-span-3">
                  <span className="font-display block text-6xl leading-none tracking-tight text-pure-black transition-colors group-hover:text-saffron-orange sm:text-7xl">
                    {service.number}
                  </span>
                </div>

                {/* Right Content */}
                <div className="space-y-6 lg:col-span-9">
                  <div className="space-y-3">
                    <h2 className="text-2xl font-semibold tracking-tight text-pure-black sm:text-3xl">
                      {service.title}
                    </h2>

                    <div className="flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-pure-black/15 bg-pure-black/5 px-3.5 py-1 text-xs font-medium text-pure-black/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Preview Media + Description & CTA */}
                  <div className="grid gap-6 md:grid-cols-12 md:items-stretch">
                    <div className="overflow-hidden rounded-2xl border border-pure-black/15 bg-pure-black md:col-span-7">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="aspect-[16/10] h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-col justify-between gap-6 md:col-span-5">
                      <p className="text-sm leading-relaxed text-pure-black/80 sm:text-base">
                        {service.description}
                      </p>

                      <div>
                        <Button
                          href="#contact"
                          onClick={(event) => {
                            event.preventDefault()
                            scrollToSection('contact')
                          }}
                        >
                          Connect Us
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
