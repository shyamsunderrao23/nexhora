import { METRICS_DATA } from '../../data/portfolioData'

/**
 * Three-column impact metrics strip spanning full edge-to-edge width.
 */
function MetricsSection() {
  return (
    <section
      id="metrics"
      className="w-full bg-warm-offwhite px-3 pt-2 pb-16 sm:px-6 lg:pb-24"
    >
      <div className="grid gap-8 md:grid-cols-3 md:gap-6">
        {METRICS_DATA.map((item) => (
          <div key={item.value} className="border-t border-soft-sand pt-6">
            <p className="text-4xl font-bold tracking-tight text-civic-brown sm:text-5xl lg:text-6xl">
              {item.value}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-charcoal-umber">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default MetricsSection
