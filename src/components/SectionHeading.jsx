export default function SectionHeading({ id, eyebrow, title, children }) {
  return (
    <div className="reveal max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-mint">{eyebrow}</p>
      <h2 id={id} className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {children && <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{children}</p>}
    </div>
  )
}
