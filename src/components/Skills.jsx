import { skillGroups } from '../data/projects.js'
import SectionHeading from './SectionHeading.jsx'

const ACCENTS = ['text-mint', 'text-lilac', 'text-amber', 'text-fg']

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-4 border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id="skills-title" eyebrow="Toolkit" title="Skills">
          Every tool listed here is used in the projects above, so you can open the code and see it in practice.
        </SectionHeading>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {skillGroups.map((g, i) => (
            <div
              key={g.title}
              className="reveal rounded-3xl border border-line bg-surface/60 p-6 sm:p-7"
              style={{ '--delay': `${i * 70}ms` }}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-semibold tracking-tight text-fg">{g.title}</h3>
                <span className={`font-mono text-xs ${ACCENTS[i % ACCENTS.length]}`} aria-hidden="true">
                  0{i + 1}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted">{g.blurb}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="rounded-lg bg-ink/60 px-3 py-1.5 text-sm text-fg/90 ring-1 ring-line">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
