import { useState } from 'react'
import { profile } from '../data/projects.js'
import { ArrowUpRight, CopyIcon, GitHubIcon, MailIcon } from './Icons.jsx'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-4 border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="reveal relative overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-surface via-ink-2 to-ink p-8 sm:p-12 lg:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-lilac/10 blur-3xl"
          />
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-mint">Contact</p>
          <h2
            id="contact-title"
            className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-fg sm:text-5xl md:text-6xl"
          >
            Have data, a question or a project in mind?{' '}
            <span className="font-serif font-normal italic text-mint">Let’s talk.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-muted">
            I’m open to data science roles, research collaborations and projects in education, social impact and
            sports analytics.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-mint px-5 py-3.5 text-sm font-semibold text-ink transition hover:bg-[#9aead2] sm:text-base"
            >
              <MailIcon />
              <span className="break-all">{profile.email}</span>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-line-strong px-4 py-3.5 text-sm text-fg transition hover:border-mint/50 hover:text-mint"
            >
              <CopyIcon width={16} height={16} />
              {copied ? 'Copied' : 'Copy email'}
            </button>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-line-strong px-4 py-3.5 text-sm text-fg transition hover:border-mint/50 hover:text-mint"
            >
              <GitHubIcon width={16} height={16} />
              github.com/{profile.githubHandle}
              <ArrowUpRight width={14} height={14} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
          <p className="sr-only" aria-live="polite">
            {copied ? 'Email address copied to clipboard' : ''}
          </p>
        </div>
      </div>
    </section>
  )
}
