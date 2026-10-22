import { profile } from '../data/projects.js'
import SectionHeading from './SectionHeading.jsx'

const THREADS = [
  {
    title: 'Research',
    text: 'I start from the question and the evidence. My master’s thesis on HIV/AIDS and economic resilience across 48 Sub-Saharan African countries taught me to document sources, keep missing data visible and never confuse association with cause.',
  },
  {
    title: 'Analysis',
    text: 'Cleaning, validating and modelling data is where most of the work lives. I write down the assumptions, separate recorded data from illustrative models and report what a result can and cannot support.',
  },
  {
    title: 'Practical delivery',
    text: 'Coordinating projects means caring whether the work gets used. So I turn analysis into things people can open: dashboards, data-quality tools and a research workspace, with READMEs, tests and clear limits.',
  },
]

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-4 border-t border-line py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading id="about-title" eyebrow="About me" title="From question to working tool">
            My path runs from commercial law to data science. That mix shapes how I work: careful with evidence,
            clear about trade-offs and focused on whether something is useful to the people it is for.
          </SectionHeading>

          <div className="reveal mt-10">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-faint">Education</h3>
            <ol className="mt-5 space-y-4">
              {profile.education.map((e) => (
                <li key={e.degree} className="relative rounded-2xl border border-line bg-surface/60 p-5 pl-6">
                  <span className="absolute left-0 top-6 h-8 w-0.5 rounded-full bg-mint" aria-hidden="true" />
                  <p className="font-semibold text-fg">{e.degree}</p>
                  <p className="mt-0.5 text-sm text-mint">{e.school}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{e.note}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="lg:pt-24">
          <ol className="space-y-4">
            {THREADS.map((t, i) => (
              <li
                key={t.title}
                className="reveal grid grid-cols-[auto_1fr] gap-5 rounded-2xl border border-line bg-gradient-to-br from-surface/80 to-ink-2/60 p-6"
                style={{ '--delay': `${i * 90}ms` }}
              >
                <span className="font-serif text-4xl italic leading-none text-mint/80" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-fg">{t.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="reveal mt-8">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-faint">Interests</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {profile.interests.map((i) => (
                <li key={i} className="rounded-full border border-line-strong px-3.5 py-1.5 text-sm text-fg">
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
