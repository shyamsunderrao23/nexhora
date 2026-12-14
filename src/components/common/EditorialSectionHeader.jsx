import AnimatedTitle from './AnimatedTitle'

/**
 * Shared full-width editorial section header with animated two-line title, right subtext, and bottom divider.
 */
function EditorialSectionHeader({ titleTop, titleBottom, subtitleTop, subtitleBottom }) {
  return (
    <div className="flex flex-col justify-between gap-4 border-b border-soft-sand pb-8 sm:flex-row sm:items-end">
      <AnimatedTitle line1={titleTop} line2={titleBottom} />

      <p className="text-sm leading-relaxed text-charcoal-umber sm:text-right">
        {subtitleTop}
        <br />
        {subtitleBottom}
      </p>
    </div>
  )
}

export default EditorialSectionHeader
