/**
 * Consistent page/section heading using Deep Civic Brown and Charcoal Umber.
 */
function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="border-b border-soft-sand pb-6">
      {eyebrow && (
        <span className="inline-block rounded-full bg-saffron-orange px-3 py-1 text-xs font-semibold tracking-wide text-pure-white uppercase">
          {eyebrow}
        </span>
      )}
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-civic-brown sm:text-4xl">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-charcoal-umber">
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionHeader
