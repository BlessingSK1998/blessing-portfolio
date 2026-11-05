import { FILTERS, IMAGE_SOURCE_LABELS } from '../data/projects.js'
import { ArrowUpRight, GitHubIcon } from './Icons.jsx'

// Respects Vite's `base`, so images also load when the site is served from a sub-path (GitHub Pages)
const BASE = import.meta.env.BASE_URL

const KIND = {
  product: { label: 'Deployed product', className: 'border-mint/30 bg-mint/10 text-mint' },
  analysis: { label: 'Analytical project', className: 'border-amber/30 bg-amber/10 text-amber' },
}

const categoryLabel = (id) => FILTERS.find((f) => f.id === id)?.label ?? id

export default function ProjectCard({ project, wide = false, index = 0 }) {
  const kind = KIND[project.kind]
  const titleId = `project-${project.id}`

  return (
    <article
      aria-labelledby={titleId}
      className={`card-filter-enter group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface/70 transition-colors duration-300 hover:border-line-strong ${
        wide ? 'md:col-span-2 lg:grid lg:grid-cols-[1.35fr_1fr]' : ''
      }`}
      style={{ animationDelay: `${Math.min(index, 6) * 50}ms` }}
    >
      <Preview project={project} eager={wide} />

      <div className={`flex flex-1 flex-col p-6 sm:p-7 ${wide ? 'lg:justify-center lg:p-10' : ''}`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${kind.className}`}>
            {kind.label}
          </span>
          {project.kindNote && <span className="text-xs text-muted">{project.kindNote}</span>}
        </div>

        <h3
          id={titleId}
          className={`mt-4 font-semibold tracking-[-0.02em] text-fg ${wide ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}
        >
          {project.title}
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tech.map((t) => (
            <li key={t} className="rounded-md bg-ink/60 px-2 py-1 font-mono text-[11px] text-fg/80 ring-1 ring-line">
              {t}
            </li>
          ))}
        </ul>

        <p className="mt-4 text-xs text-faint">
          <span className="sr-only">Categories: </span>
          {project.categories.map(categoryLabel).join(' · ')}
        </p>

        <div className="mt-6 flex flex-wrap gap-2 pt-1 lg:mt-auto lg:pt-6">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-fg px-3.5 py-2 text-sm font-semibold text-ink transition hover:bg-mint"
            >
              {project.liveLabel || 'Live demo'}
              <ArrowUpRight width={16} height={16} />
              <span className="sr-only">for {project.title} (opens in a new tab)</span>
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong px-3.5 py-2 text-sm font-medium text-fg transition hover:border-mint/50 hover:text-mint"
            >
              <GitHubIcon width={16} height={16} />
              Code
              <span className="sr-only">for {project.title} on GitHub (opens in a new tab)</span>
            </a>
          )}
          {!project.github && (
            <span className="inline-flex items-center rounded-lg px-1 py-2 text-xs text-faint">
              Source not public
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

function Preview({ project, eager }) {
  const img = project.image
  const caption = img ? IMAGE_SOURCE_LABELS[img.source] : 'Illustrative preview'

  return (
    <figure className="relative m-0 flex flex-col overflow-hidden border-b border-line lg:border-b-0">
      <div className={`aspect-[16/10] w-full flex-1 overflow-hidden ${img?.fit === 'contain' ? 'bg-white' : 'bg-ink-2'}`}>
        {img ? (
          <img
            src={`${BASE}projects/${img.base}-1280.webp`}
            srcSet={`${BASE}projects/${img.base}-640.webp 640w, ${BASE}projects/${img.base}-1280.webp ${img.width}w`}
            sizes="(min-width: 1024px) 50vw, (min-width: 768px) 50vw, 100vw"
            width={img.width}
            height={img.height}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            alt={`${project.title}: ${caption.toLowerCase()}`}
            className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.025] ${
              img.fit === 'contain' ? 'object-contain p-3' : 'object-cover object-top'
            }`}
          />
        ) : (
          <IllustrativePreview title={project.title} />
        )}
      </div>
      <figcaption className="flex items-center gap-2 border-t border-line bg-ink-2 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
        <span
          aria-hidden="true"
          className={`size-1.5 rounded-full ${img?.source === 'live' ? 'bg-mint' : img ? 'bg-lilac' : 'bg-faint'}`}
        />
        {caption}
      </figcaption>
    </figure>
  )
}

// CSS-only stand-in used when a project has no real image. Clearly labelled as illustrative.
function IllustrativePreview({ title }) {
  const bars = [38, 62, 48, 80, 56, 92, 70]
  return (
    <div
      role="img"
      aria-label={`Illustrative preview for ${title}, not a screenshot`}
      className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-surface-2 via-ink-2 to-ink p-6"
    >
      <span className="font-mono text-xs text-muted">{title}</span>
      <div className="flex h-1/2 items-end gap-2">
        {bars.map((h, i) => (
          <span
            key={i}
            className="flex-1 rounded-t bg-gradient-to-t from-mint/20 to-mint/60"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </div>
  )
}
