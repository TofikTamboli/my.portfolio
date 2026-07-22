import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'
import ThemeToggle from './ThemeToggle'

const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
]

export default function Nav() {
  const [active, setActive] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-bg/80 backdrop-blur-xl transition-colors duration-500">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        {/* Brand Profile */}
        <a href="#home" className="flex items-center gap-3 group">
          <img
            src="/profile.jpg"
            alt="Tofik Tamboli"
            className="h-9 w-9 shrink-0 rounded-full border border-indigo-500/40 object-cover transition-transform duration-300 group-hover:scale-105 shadow-sm"
          />
          <span className="font-display text-sm font-bold text-ink tracking-tight">
            Tofik Tamboli
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden items-center gap-1 rounded-full border border-ink/15 bg-surface/10 p-1.5 backdrop-blur-md md:flex">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="relative rounded-full px-5 py-2 text-[13px] font-medium transition-colors duration-300"
            >
              {active === s.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full border border-indigo-500/40 bg-indigo-500/10 shadow-[0_0_12px_rgba(99,102,241,0.2)]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span
                className={`relative z-10 transition-colors duration-300 ${
                  active === s.id ? 'text-indigo-primary font-bold' : 'text-ink-dim hover:text-ink'
                }`}
              >
                {s.label}
              </span>
            </a>
          ))}
        </div>

        {/* Right Controls (Theme Toggle & Mobile Menu Button) */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          {/* Mobile Menu Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-surface/10 text-ink md:hidden cursor-pointer"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-ink/10 bg-bg/95 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-2 p-5 font-mono text-sm">
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 transition-colors ${
                    active === s.id
                      ? 'bg-indigo-500/15 text-indigo-primary font-bold border border-indigo-500/30'
                      : 'text-ink-dim hover:bg-surface/10 hover:text-ink'
                  }`}
                >
                  <span>{s.label}</span>
                  {active === s.id && <span className="h-2 w-2 rounded-full bg-indigo-primary" />}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
