import { useState } from 'react'
import Button from '../components/common/Button'
import SectionHeader from '../components/common/SectionHeader'
import PageContainer from '../components/layout/PageContainer'
import { PROJECTS } from '../data/portfolioData'

const CATEGORIES = ['All', 'Web App', 'Dashboard', 'Design System']

function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory)

  return (
    <PageContainer className="space-y-8">
      <SectionHeader
        eyebrow="Portfolio"
        title="Selected Projects"
        subtitle="Explore web applications, dashboards, and design systems built with React and Tailwind CSS."
      />

      {/* Category Filter Tabs */}
      <div role="tablist" aria-label="Project categories" className="flex flex-wrap gap-2">
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`rounded-lg border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                isActive
                  ? 'border-saffron-orange bg-saffron-orange text-pure-white'
                  : 'border-pure-white/25 bg-pure-black text-pure-white hover:border-warm-amber hover:text-warm-amber'
              }`}
            >
              {category}
            </button>
          )
        })}
      </div>

      {/* Project Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col justify-between rounded-xl border border-pure-white bg-pure-white p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-saffron-orange px-3 py-0.5 text-xs font-semibold text-pure-white">
                  {project.status}
                </span>
                <span className="text-xs font-medium text-pure-black/70">
                  {project.category} &bull; {project.year}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-bold text-pure-black">{project.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-pure-black/75">
                {project.summary}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-pure-black/15 pt-4">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-pure-black/15 bg-pure-black/5 px-2.5 py-1 text-xs font-medium text-pure-black/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Bottom Info Banner */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-pure-white/20 bg-pure-black p-6 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-lg font-bold text-pure-white">Have a project in mind?</h3>
          <p className="mt-1 text-sm text-pure-white/75">
            Let&apos;s plan your next website or product interface together.
          </p>
        </div>
        <Button to="/contact" variant="light">
          Start a Conversation
        </Button>
      </div>
    </PageContainer>
  )
}

export default ProjectsPage
