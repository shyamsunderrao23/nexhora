import Button from '../components/common/Button'
import SectionHeader from '../components/common/SectionHeader'
import PageContainer from '../components/layout/PageContainer'
import { SERVICES } from '../data/portfolioData'

function ServicesPage() {
  return (
    <PageContainer className="space-y-10">
      <SectionHeader
        eyebrow="Services"
        title="How I Can Help"
        subtitle="Structured design and frontend engineering tailored for clarity, speed, and maintainability."
      />

      <div className="grid gap-6 md:grid-cols-3">
        {SERVICES.map((service, index) => (
          <article
            key={service.title}
            className="flex flex-col justify-between rounded-xl border border-soft-sand bg-pure-white p-6"
          >
            <div>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-saffron-orange text-sm font-bold text-pure-white">
                0{index + 1}
              </span>
              <h2 className="mt-4 text-xl font-bold text-civic-brown">{service.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-umber">
                {service.description}
              </p>
            </div>

            <ul className="mt-6 space-y-2 border-t border-soft-sand pt-4">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm font-medium text-charcoal-umber"
                >
                  <span className="h-2 w-2 rounded-full bg-saffron-orange" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {/* Process Banner */}
      <section className="rounded-xl border border-soft-sand bg-warm-offwhite p-6 sm:p-8">
        <h2 className="text-xl font-bold text-civic-brown">Engagement Workflow</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          <div className="rounded-lg border border-soft-sand bg-pure-white p-5">
            <p className="text-xs font-semibold text-saffron-orange uppercase">Step 1</p>
            <h3 className="mt-1 text-base font-bold text-civic-brown">Discovery &amp; Scope</h3>
            <p className="mt-1.5 text-sm text-charcoal-umber">
              Align on pages, user flows, content structure, and delivery milestones.
            </p>
          </div>
          <div className="rounded-lg border border-soft-sand bg-pure-white p-5">
            <p className="text-xs font-semibold text-saffron-orange uppercase">Step 2</p>
            <h3 className="mt-1 text-base font-bold text-civic-brown">Build &amp; Iterate</h3>
            <p className="mt-1.5 text-sm text-charcoal-umber">
              Implement clean React components styled with consistent design tokens.
            </p>
          </div>
          <div className="rounded-lg border border-soft-sand bg-pure-white p-5">
            <p className="text-xs font-semibold text-saffron-orange uppercase">Step 3</p>
            <h3 className="mt-1 text-base font-bold text-civic-brown">Verify &amp; Launch</h3>
            <p className="mt-1.5 text-sm text-charcoal-umber">
              Test responsiveness, accessibility, and production build performance.
            </p>
          </div>
        </div>

        <div className="mt-6">
          <Button to="/contact" variant="primary">
            Request a Quote
          </Button>
        </div>
      </section>
    </PageContainer>
  )
}

export default ServicesPage
