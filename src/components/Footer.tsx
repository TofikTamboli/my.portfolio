export default function Footer() {
  const links = [
    { label: 'Email', href: 'mailto:tofiktamboli7020@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/TofikTamboli' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tofik-tamboli' },
    { label: 'X (Twitter)', href: 'https://x.com/TofikTambol' },
  ]

  return (
    <footer className="border-t border-ink/10 px-6 py-14 text-center bg-bg/50 backdrop-blur-md">
      <div className="mx-auto max-w-4xl space-y-4">
        <span className="eyebrow">03 — Contact & Links</span>
        <h3 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Let's build something exceptional.
        </h3>

        <div className="flex flex-wrap justify-center gap-3 pt-2 sm:gap-6">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="rounded-full border border-ink/10 bg-surface/5 px-4 py-2 text-[13px] font-medium text-ink-dim transition-all duration-300 hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-indigo-primary"
            >
              {l.label}
            </a>
          ))}
        </div>

        <p className="mt-8 font-mono text-[11px] text-ink-faint">
          © {new Date().getFullYear()} Tofik Tamboli. Engineered for high performance & AI Deveolpment.
        </p>
      </div>
    </footer>
  )
}
