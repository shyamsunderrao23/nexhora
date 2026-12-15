import { Link } from 'react-router-dom'
import { ArrowUpRightIcon } from './Icons'

const VARIANT_STYLES = {
  dark: {
    button: 'bg-pure-black text-pure-white hover:bg-saffron-orange',
    badge: 'bg-pure-white text-pure-black group-hover:text-saffron-orange',
  },
  light: {
    button: 'bg-pure-white text-pure-black hover:bg-saffron-orange hover:text-pure-white',
    badge:
      'bg-pure-black text-pure-white group-hover:bg-pure-white group-hover:text-saffron-orange',
  },
  accent: {
    button: 'bg-saffron-orange text-pure-white hover:bg-pure-white hover:text-pure-black',
    badge:
      'bg-pure-white text-saffron-orange group-hover:bg-saffron-orange group-hover:text-pure-white',
  },
}

const VARIANT_ALIASES = {
  dark: VARIANT_STYLES.dark,
  light: VARIANT_STYLES.light,
  primary: VARIANT_STYLES.dark,
  secondary: VARIANT_STYLES.light,
  accent: VARIANT_STYLES.accent,
}

/**
 * Unified pill CTA button with rolling label/arrow hover motion and circular arrow badge.
 */
function Button({
  children,
  to,
  state,
  href,
  type = 'button',
  variant = 'dark',
  fullWidth = false,
  className = '',
  onClick,
}) {
  const styles = VARIANT_ALIASES[variant] || VARIANT_STYLES.dark
  const layoutClasses = fullWidth
    ? 'relative flex min-h-14 w-full items-center justify-center py-2 pr-14 pl-14'
    : 'inline-flex items-center gap-4 py-2 pr-2 pl-6'

  const baseClasses = `group rounded-full text-sm font-semibold transition-colors duration-300 sm:text-base cursor-pointer ${styles.button} ${layoutClasses} ${className}`

  const rollingLabel = (
    <span className="relative inline-flex overflow-hidden leading-[1.35]">
      <span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
      >
        {children}
      </span>
    </span>
  )

  const arrowBadge = (
    <span
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full transition-all duration-300 group-hover:scale-105 ${styles.badge} ${
        fullWidth ? 'absolute right-2' : 'relative'
      }`}
    >
      <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-7 group-hover:-translate-y-7" />
      <ArrowUpRightIcon className="absolute h-4 w-4 -translate-x-7 translate-y-7 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:translate-y-0" />
    </span>
  )

  if (to) {
    return (
      <Link to={to} state={state} onClick={onClick} className={baseClasses}>
        {rollingLabel}
        {arrowBadge}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} onClick={onClick} className={baseClasses}>
        {rollingLabel}
        {arrowBadge}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={baseClasses}>
      {rollingLabel}
      {arrowBadge}
    </button>
  )
}

export default Button
