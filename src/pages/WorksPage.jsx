import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AnimatedTitle from '../components/common/AnimatedTitle'
import Button from '../components/common/Button'
import { ALL_WORKS } from '../data/portfolioData'

const WORK_CATEGORIES = [
  'All',
  'Web Experience',
  'Brand Campaign',
  'Digital Identity',
  'Product & Motion',
]

function WorksPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const filteredWorks =
    activeCategory === 'All'
      ? ALL_WORKS
      : ALL_WORKS.filter((item) => item.category === activeCategory)

  return (
    <div className="w-full bg-pure-black px-3 py-8 sm:px-6 lg:py-12">
      <div className="w-full space-y-10">
        {/* Top Back Link & Page Header */}
        <div className="space-y-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-pure-white/25 bg-pure-black px-4 py-2 text-xs font-semibold text-pure-white transition-colors hover:border-saffron-orange hover:text-warm-amber"
          >
            <span aria-hidden="true">&larr;</span>
            <span>Back to Home</span>
          </Link>

          <div className="flex flex-col justify-between gap-4 border-b border-pure-white/20 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-widest text-warm-amber uppercase">
                ALL PROJECTS
              </p>
              <AnimatedTitle
                as="h1"
                line1="Work that"
                line2="inspires"
                className="font-display mt-3 text-5xl leading-[0.96] tracking-wide text-pure-white uppercase sm:text-6xl lg:text-[4.25rem]"
              />
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-pure-white/75 sm:text-right">
              Every brand, web experience, and digital identity we have shipped to turn ideas into
              lasting impact.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {WORK_CATEGORIES.map((category) => {
            const isActive = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-colors sm:text-sm cursor-pointer ${
                  isActive
                    ? 'border-saffron-orange bg-saffron-orange text-pure-white'
                    : 'border-pure-white/25 bg-pure-black text-pure-white hover:border-warm-amber hover:text-warm-amber'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* All Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredWorks.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-pure-white bg-pure-white transition-colors hover:border-saffron-orange"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-pure-black">
                <img
                  src={item.image}
                  alt={`${item.title} — ${item.category}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-pure-black/85 via-pure-black/25 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                  <h2 className="text-2xl font-bold tracking-tight text-pure-white">
                    {item.title}
                  </h2>
                  <span className="rounded-full bg-saffron-orange px-3 py-0.5 text-xs font-semibold text-pure-white">
                    {item.year}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="font-mono text-xs font-semibold tracking-wider text-saffron-orange uppercase">
                    {item.category}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-pure-black/75">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-pure-black/15 pt-4">
                  {item.deliverables.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-pure-black/15 bg-pure-black/5 px-3 py-1 text-xs font-medium text-pure-black/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA Strip */}
        <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-pure-white/20 bg-pure-black p-7 text-pure-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="font-display text-3xl leading-[0.98] tracking-wide text-pure-white uppercase sm:text-4xl">
              Want to build something together?
            </h2>
            <p className="mt-1.5 text-sm text-pure-white/75">
              Explore our process or head back to the Home showcase.
            </p>
          </div>

          <Button to="/" state={{ scrollTo: 'how-we-work' }} variant="accent" className="shrink-0">
            See how we work
          </Button>
        </div>
      </div>
    </div>
  )
}

export default WorksPage
