import { useState } from 'react'
import { ABOUT_DATA, CONTACT_DATA } from '../../data/portfolioData'
import AnimatedTitle from '../common/AnimatedTitle'
import Button from '../common/Button'

/**
 * "Contact Us" marquee + dark container with white inquiry card.
 */
function ContactSection() {
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    setFormData({
      email: '',
      phone: '',
      message: '',
    })
  }

  return (
    <section
      id="contact"
      className="w-full scroll-mt-16 overflow-hidden bg-pure-black pt-4 pb-16 lg:pb-24"
    >
      {/* Top Scrolling Marquee Headline */}
      <div className="relative mb-6 overflow-hidden py-2 select-none" aria-hidden="true">
        <div className="animate-contact-marquee flex w-max items-center gap-12 whitespace-nowrap">
          {Array.from({ length: 6 }).map((_, idx) => (
            <span
              key={idx}
              className="font-display text-6xl leading-none tracking-wide text-pure-white uppercase sm:text-7xl lg:text-8xl"
            >
              {CONTACT_DATA.marqueeLabel}
            </span>
          ))}
        </div>

        {/* Soft edge fade masks matching Pure Black (#000000) */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-pure-black to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-pure-black to-transparent sm:w-28" />
      </div>

      {/* Main Contact Block (#000000 Black Frame) */}
      <div className="w-full px-3 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-pure-white/20 bg-pure-black p-6 text-pure-white sm:p-10 lg:p-14">
          {/* Subtle Orange Accent Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-saffron-orange/15 blur-3xl"
          />

          <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left Info & Team Squad Card */}
            <div className="flex flex-col justify-between gap-12 lg:col-span-6">
              <div className="space-y-6">
                <p className="text-xs font-medium text-warm-amber">
                  {CONTACT_DATA.eyebrow}
                </p>

                <AnimatedTitle
                  line1={CONTACT_DATA.titleTop}
                  line2={CONTACT_DATA.titleBottom}
                  className="font-display text-5xl leading-[0.96] tracking-wide text-pure-white uppercase sm:text-6xl lg:text-[4.25rem]"
                />

                <p className="max-w-sm text-sm leading-relaxed text-pure-white/75">
                  {CONTACT_DATA.subtitle}
                </p>

                <div className="flex items-center gap-2.5 pt-2 text-sm font-medium text-pure-white">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
                    <path
                      d="M12 7.5V12L15 13.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{CONTACT_DATA.supportBadge}</span>
                </div>
              </div>

              {/* Team Squad Floating Card */}
              <div className="max-w-xs rounded-2xl border border-pure-white/20 bg-pure-white/5 p-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex items-center -space-x-2.5">
                    {ABOUT_DATA.team.map((member) => (
                      <img
                        key={member.name}
                        src={member.image}
                        alt={member.name}
                        className="h-9 w-9 rounded-full border-2 border-pure-black object-cover"
                      />
                    ))}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-pure-white">{CONTACT_DATA.teamTitle}</p>
                    <p className="text-xs text-pure-white/70">{CONTACT_DATA.teamHandle}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-pure-white/15 pt-3.5 text-xs font-medium text-pure-white">
                  <span className="inline-block h-2 w-2 rounded-full bg-saffron-orange" />
                  <span>{CONTACT_DATA.availability}</span>
                </div>
              </div>
            </div>

            {/* Right Pure White Inquiry Card (#FFFFFF) */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-pure-white bg-pure-white p-6 text-pure-black shadow-2xl sm:p-9">
                {submitted && (
                  <div
                    role="status"
                    className="mb-6 rounded-xl border border-saffron-orange bg-saffron-orange/10 p-4 text-sm font-medium text-pure-black"
                  >
                    Thank you! Your message has been received — we&apos;ll reply shortly.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-pure-black/75"
                    >
                      Your Email*
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="mt-1.5 w-full border-b border-pure-black/20 bg-pure-white py-2.5 text-sm text-pure-black placeholder:text-pure-black/45 focus:border-saffron-orange focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-pure-black/75"
                    >
                      Your Phone*
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      className="mt-1.5 w-full border-b border-pure-black/20 bg-pure-white py-2.5 text-sm text-pure-black placeholder:text-pure-black/45 focus:border-saffron-orange focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-pure-black/75"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project"
                      className="mt-1.5 w-full resize-y border-b border-pure-black/20 bg-pure-white py-2 text-sm text-pure-black placeholder:text-pure-black/45 focus:border-saffron-orange focus:outline-none"
                    />
                  </div>

                  <Button type="submit" fullWidth className="mt-2">
                    Send message
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
