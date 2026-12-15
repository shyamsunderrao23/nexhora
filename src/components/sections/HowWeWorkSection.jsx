import { HOW_WE_WORK_DATA } from '../../data/portfolioData'
import AnimatedTitle from '../common/AnimatedTitle'

/**
 * "HOW WE WORK" three-stage process section spanning full edge-to-edge width.
 */
function HowWeWorkSection() {
  return (
    <section
      id="how-we-work"
      className="w-full scroll-mt-16 bg-pure-black px-3 pt-4 pb-16 sm:px-6 lg:pb-24"
    >
      <div className="w-full space-y-10 pt-6">
        {/* Eyebrow + Header Row */}
        <div className="space-y-4 border-b border-pure-white/20 pb-8">
          <p className="font-display text-2xl tracking-wide text-pure-white/75 uppercase sm:text-3xl">
            {HOW_WE_WORK_DATA.eyebrow}
          </p>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <AnimatedTitle
              line1={HOW_WE_WORK_DATA.titleRegular}
              line2={HOW_WE_WORK_DATA.titleItalic}
            />

            <p className="max-w-xs text-sm leading-relaxed text-pure-white/75 sm:text-right">
              {HOW_WE_WORK_DATA.subtitle}
            </p>
          </div>
        </div>

        {/* 3 Stage Cards — Pure White cards on Black canvas */}
        <div className="grid gap-5 md:grid-cols-3">
          {HOW_WE_WORK_DATA.stages.map((stage) => (
            <article
              key={stage.number}
              className="group flex min-h-[290px] flex-col justify-between rounded-2xl border border-pure-white bg-pure-white p-7 transition-colors hover:border-saffron-orange sm:min-h-[330px] sm:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs font-semibold tracking-widest text-pure-black/70 uppercase">
                  {stage.meta}
                </span>
                <span className="font-serif text-2xl font-medium text-saffron-orange italic transition-colors group-hover:text-warm-amber sm:text-3xl">
                  {stage.number}
                </span>
              </div>

              <div className="pt-14">
                <h3 className="text-3xl font-semibold tracking-tight text-pure-black sm:text-4xl">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-pure-black/75">
                  {stage.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowWeWorkSection
