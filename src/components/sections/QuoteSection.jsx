import { QUOTE_DATA } from '../../data/portfolioData'
import AnimatedTitle from '../common/AnimatedTitle'

/**
 * Editorial quote-only section placed after Contact Us and above the footer.
 */
function QuoteSection() {
  return (
    <section
      id="quote"
      aria-label="Studio Quote"
      className="w-full bg-warm-offwhite px-3 pt-4 pb-16 sm:px-6 lg:pb-24"
    >
      <div className="mx-auto flex w-full flex-col items-center py-10 text-center sm:py-14 lg:py-16">
        <span
          aria-hidden="true"
          className="font-display mb-3 text-6xl leading-none text-saffron-orange select-none sm:text-7xl"
        >
          &ldquo;
        </span>

        <blockquote className="max-w-5xl">
          <AnimatedTitle
            as="p"
            line1={QUOTE_DATA.quoteTop}
            line2={QUOTE_DATA.quoteBottom}
            className="font-display text-4xl leading-[0.98] tracking-wide text-civic-brown uppercase sm:text-6xl lg:text-[4.25rem]"
          />
        </blockquote>

        <p className="mt-6 text-xs font-semibold tracking-[0.22em] text-charcoal-umber uppercase sm:text-sm">
          &mdash; {QUOTE_DATA.attribution}
        </p>
      </div>
    </section>
  )
}

export default QuoteSection
