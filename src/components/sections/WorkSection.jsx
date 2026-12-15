import { WORK_DATA } from '../../data/portfolioData'
import Button from '../common/Button'
import EditorialSectionHeader from '../common/EditorialSectionHeader'

/**
 * "Work that inspires" showcase grid spanning full edge-to-edge width.
 */
function WorkSection() {
  return (
    <section
      id="projects"
      className="w-full scroll-mt-16 bg-pure-black px-3 pt-4 pb-16 sm:px-6 lg:pb-24"
    >
      <div className="w-full space-y-8 pt-6">
        <EditorialSectionHeader
          titleTop={WORK_DATA.titleTop}
          titleBottom={WORK_DATA.titleBottom}
          subtitleTop={WORK_DATA.subtitleTop}
          subtitleBottom={WORK_DATA.subtitleBottom}
        />

        {/* 2-Column Editorial Visual Cards */}
        <div className="grid gap-5 md:grid-cols-2">
          {WORK_DATA.items.map((item) => (
            <article
              key={item.id}
              className="group relative aspect-square overflow-hidden rounded-2xl border border-pure-white/20 bg-pure-black transition-colors hover:border-saffron-orange sm:aspect-[4/4.1]"
            >
              <img
                src={item.image}
                alt={`${item.title} — ${item.category}`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Subtle bottom black scrim for readable overlay text */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-pure-black/85 via-pure-black/25 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-7">
                <h3 className="text-2xl font-bold tracking-tight text-pure-white sm:text-3xl">
                  {item.title}
                </h3>

                <div className="text-right text-xs leading-snug text-pure-white/80 sm:text-sm">
                  <p className="font-semibold text-pure-white">{item.year}</p>
                  <p>{item.category}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Explore All Projects Pill CTA */}
        <div className="flex justify-center pt-4">
          <Button to="/works" variant="light">
            Explore all projects
          </Button>
        </div>
      </div>
    </section>
  )
}

export default WorkSection
