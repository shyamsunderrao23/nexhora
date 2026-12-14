import { useEffect, useRef, useState } from 'react'

/**
 * Two-line display heading that reveals each line smoothly and slowly
 * from below its baseline mask when scrolled into view.
 */
function AnimatedTitle({
  as = 'h2',
  line1,
  line2,
  className = 'font-display text-5xl leading-[0.96] tracking-wide text-civic-brown uppercase sm:text-6xl lg:text-[4.25rem]',
  line2ClassName = 'text-saffron-orange',
}) {
  const titleRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const Tag = as

  useEffect(() => {
    const el = titleRef.current
    if (!el) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag ref={titleRef} className={className}>
      <span className="block overflow-hidden py-[0.04em]">
        <span
          style={{
            transitionDuration: '950ms',
            transitionDelay: '80ms',
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className={`block transition-all ${
            visible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
          }`}
        >
          {line1}
        </span>
      </span>

      {line2 && (
        <span className="block overflow-hidden py-[0.04em]">
          <span
            style={{
              transitionDuration: '950ms',
              transitionDelay: '300ms',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className={`block transition-all ${line2ClassName} ${
              visible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
            }`}
          >
            {line2}
          </span>
        </span>
      )}
    </Tag>
  )
}

export default AnimatedTitle
