import { useMemo, useState } from 'react'
import { FILTERS, profile, projects } from '../data/projects.js'
import ProjectCard from './ProjectCard.jsx'
import SectionHeading from './SectionHeading.jsx'
import { ArrowUpRight } from './Icons.jsx'

const MAX_PROJECTS = 8

export default function Projects() {
  const [filter, setFilter] = useState('all')

  const visible = useMemo(() => {
    const list = filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))
    return list.slice(0, MAX_PROJECTS)
  }, [filter])

  // Hide filter buttons that would show nothing
  const filters = FILTERS.filter((f) => f.id === 'all' || projects.some((p) => p.categories.includes(f.id)))
  const activeLabel = FILTERS.find((f) => f.id === filter)?.label

  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id="projects-title" eyebrow="Selected work" title="Projects">
          Deployed tools you can open today, and analytical projects where the method and the evidence matter
          more than the interface. Each preview says what it is: a live screenshot, a repository figure or
          notebook output.
        </SectionHeading>

        <div className="reveal mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const pressed = filter === f.id
              const count =
                f.id === 'all' ? projects.length : projects.filter((p) => p.categories.includes(f.id)).length
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setFilter(f.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
                    pressed
                      ? 'border-mint bg-mint text-ink'
                      : 'border-line-strong text-muted hover:border-fg/40 hover:text-fg'
                  }`}
                >
                  {f.label}
                  <span className={`font-mono text-[11px] ${pressed ? 'text-ink/70' : 'text-faint'}`}>{count}</span>
                </button>
              )
            })}
          </div>

          <div className="flex shrink-0 items-center gap-4 whitespace-nowrap text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-mint" aria-hidden="true" /> Deployed product
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-amber" aria-hidden="true" /> Analytical project
            </span>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
          {filter === 'all' ? '' : ` in ${activeLabel}`}.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:gap-6">
          {visible.map((p, i) => {
            // Featured cards span both columns in the "All" view. If that leaves an odd
            // number of regular cards, the last one spans too so the grid has no gap.
            const featured = filter === 'all' && p.featured
            const regular = visible.filter((v) => !(filter === 'all' && v.featured)).length
            const lastOdd = i === visible.length - 1 && !featured && regular % 2 === 1 && visible.length > 1
            return (
              <ProjectCard key={`${filter}-${p.id}`} project={p} index={i} wide={featured || lastOdd} />
            )
          })}
        </div>

        <div className="reveal mt-10 flex justify-center">
          <a
            href={`${profile.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-mint"
          >
            More repositories on GitHub
            <ArrowUpRight width={16} height={16} />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
