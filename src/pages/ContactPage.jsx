import { useState } from 'react'
import Button from '../components/common/Button'
import SectionHeader from '../components/common/SectionHeader'
import PageContainer from '../components/layout/PageContainer'
import { PROFILE } from '../data/portfolioData'

function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <PageContainer className="space-y-10">
      <SectionHeader
        eyebrow="Contact"
        title="Get in Touch"
        subtitle="Send a message with details about your project, timeline, or question."
      />

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Form Card (#FFFFFF with Pure Black text and Saffron Orange focus) */}
        <div className="rounded-xl border border-pure-white bg-pure-white p-6 sm:p-8 lg:col-span-2">
          {submitted && (
            <div
              role="status"
              className="mb-6 rounded-lg border border-saffron-orange bg-saffron-orange/10 p-4 text-sm font-medium text-pure-black"
            >
              Thank you for your message. I will get back to you shortly.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-semibold text-pure-black/80"
              >
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className="mt-1.5 w-full rounded-lg border border-pure-black/20 bg-pure-white px-4 py-2.5 text-sm text-pure-black placeholder:text-pure-black/45 focus:border-saffron-orange focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-pure-black/80"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-lg border border-pure-black/20 bg-pure-white px-4 py-2.5 text-sm text-pure-black placeholder:text-pure-black/45 focus:border-saffron-orange focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-semibold text-pure-black/80"
              >
                Project Details
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about what you'd like to build..."
                className="mt-1.5 w-full rounded-lg border border-pure-black/20 bg-pure-white px-4 py-2.5 text-sm text-pure-black placeholder:text-pure-black/45 focus:border-saffron-orange focus:outline-none"
              />
            </div>

            <Button type="submit" variant="dark">
              Submit Message
            </Button>
          </form>
        </div>

        {/* Sidebar Info Panel (#000000) */}
        <aside className="space-y-6">
          <div className="rounded-xl border border-pure-white/20 bg-pure-black p-6">
            <h2 className="text-lg font-bold text-pure-white">Direct Details</h2>
            <dl className="mt-4 divide-y divide-pure-white/15 text-sm">
              <div className="py-3">
                <dt className="font-semibold text-pure-white">Email</dt>
                <dd className="mt-0.5 text-pure-white/75">{PROFILE.email}</dd>
              </div>
              <div className="py-3">
                <dt className="font-semibold text-pure-white">Location</dt>
                <dd className="mt-0.5 text-pure-white/75">{PROFILE.location}</dd>
              </div>
              <div className="py-3">
                <dt className="font-semibold text-pure-white">Status</dt>
                <dd className="mt-1">
                  <span className="inline-block rounded-full bg-saffron-orange px-2.5 py-0.5 text-xs font-semibold text-pure-white">
                    {PROFILE.availability}
                  </span>
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </PageContainer>
  )
}

export default ContactPage
