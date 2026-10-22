import { profile, projects } from '../data/projects.js'
import { ArrowDown, GitHubIcon, PinIcon } from './Icons.jsx'

const productCount = projects.filter((p) => p.kind === 'product').length
const analysisCount = projects.length - productCount

// The three stages that connect the work: shown as a small pipeline beside the intro.
const STAGES = [
  { n: '01', label: 'Research', text: 'Frame the question, find the evidence' },
  { n: '02', label: 'Analysis', text: 'Clean, test and model the data' },
  { n: '03', label: 'Delivery', text: 'Ship a tool people can use' },
]

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 sm:pt-36">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 pb-8 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16 lg:pb-12">
        <div>
          <p className="reveal flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-[0.18em] text-muted">
            <span className="inline-flex items-center gap-2 text-mint">
              <span className="pulse-dot inline-block size-1.5 rounded-full bg-mint" aria-hidden="true" />
              {profile.headline}
            </span>
            <span aria-hidden="true" className="hidden text-faint sm:inline">/</span>
            <span className="inline-flex items-center gap-1.5">
              <PinIcon width={14} height={14} />
              {profile.location}
            </span>
          </p>

          <h1
            id="hero-title"
            className="reveal mt-6 text-[clamp(2.75rem,8vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-fg"
            style={{ '--delay': '80ms' }}
          >
            Blessing
            <br />
            <span className="font-serif text-[1.08em] font-normal italic tracking-[-0.01em] text-mint">
              Sekeramavi
            </span>
          </h1>

          <p
            className="reveal mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
            style={{ '--delay': '160ms' }}
          >
            I combine data science, research and project coordination to turn complex information into
            tools people can actually use. My work leans towards{' '}
            <span className="text-fg">education</span>, <span className="text-fg">social impact</span>,{' '}
            <span className="text-fg">research technology</span> and{' '}
            <span className="text-fg">sports analytics</span>.
          </p>

          <div className="reveal mt-10 flex flex-wrap gap-3" style={{ '--delay': '240ms' }}>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-mint px-5 py-3 text-sm font-semibold text-ink transition hover:bg-[#9aead2]"
            >
              Explore My Projects
              <ArrowDown className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface/60 px-5 py-3 text-sm font-semibold text-fg transition hover:border-mint/50 hover:text-mint"
            >
              <GitHubIcon />
              GitHub
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>

        <HeroPanel />
      </div>
    </section>
  )
}

function HeroPanel() {
  return (
    <div
      className="reveal relative rounded-3xl border border-line bg-gradient-to-b from-surface/90 to-ink-2/90 p-6 shadow-[0_30px_80px_-40px_rgb(0_0_0/0.8)] sm:p-7"
      style={{ '--delay': '200ms' }}
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
        <span>How I work</span>
        <span aria-hidden="true">question → tool</span>
      </div>

      {/* Decorative chart line: draws itself on load */}
      <svg viewBox="0 0 400 120" className="mt-5 h-24 w-full" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="heroLine" x1="0" x2="1">
            <stop offset="0" stopColor="#7ee0c3" stopOpacity="0.2" />
            <stop offset="0.6" stopColor="#7ee0c3" />
            <stop offset="1" stopColor="#c9b8ff" />
          </linearGradient>
          <linearGradient id="heroFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#7ee0c3" stopOpacity="0.16" />
            <stop offset="1" stopColor="#7ee0c3" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[30, 60, 90].map((y) => (
          <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="rgb(255 255 255 / 0.06)" strokeDasharray="2 6" />
        ))}
        <path
          d="M0 100 C40 96 60 82 90 84 S140 64 170 70 S220 44 255 50 S310 22 340 26 S380 12 400 8 L400 120 L0 120 Z"
          fill="url(#heroFill)"
        />
        <path
          className="draw-line"
          d="M0 100 C40 96 60 82 90 84 S140 64 170 70 S220 44 255 50 S310 22 340 26 S380 12 400 8"
          fill="none"
          stroke="url(#heroLine)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="396" cy="9" r="4" fill="#c9b8ff" className="pulse-dot" />
      </svg>

      <ol className="mt-6 space-y-px overflow-hidden rounded-2xl border border-line">
        {STAGES.map((s) => (
          <li key={s.n} className="flex items-baseline gap-4 bg-ink/40 px-4 py-3.5">
            <span className="font-mono text-xs text-mint">{s.n}</span>
            <span className="w-20 shrink-0 text-sm font-medium text-fg">{s.label}</span>
            <span className="text-sm text-muted">{s.text}</span>
          </li>
        ))}
      </ol>

      <dl className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-line bg-ink/40 p-4">
          <dt className="text-xs text-muted">Deployed tools</dt>
          <dd className="mt-1 text-2xl font-semibold tracking-tight text-fg">{productCount}</dd>
        </div>
        <div className="rounded-2xl border border-line bg-ink/40 p-4">
          <dt className="text-xs text-muted">Analytical projects</dt>
          <dd className="mt-1 text-2xl font-semibold tracking-tight text-fg">{analysisCount}</dd>
        </div>
      </dl>
    </div>
  )
}
