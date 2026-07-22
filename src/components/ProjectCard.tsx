import { useRef, useState, type MouseEvent } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { FiArrowUpRight, FiGithub } from 'react-icons/fi'
import type { Project } from '../data/projects'
import { TECH_MAP } from '../lib/techIcons'
import MagneticButton from './MagneticButton'
import { HeadingHighlight } from './Highlight'

interface RippleState {
  id: number
  x: number
  y: number
}

export default function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLElement>(null)
  const [ripples, setRipples] = useState<RippleState[]>([])

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 200, damping: 14, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 200, damping: 14, mass: 0.4 })

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const relX = e.clientX - rect.left - rect.width / 2
    const relY = e.clientY - rect.top - rect.height / 2
    x.set(relX * 0.04)
    y.set(relY * 0.06)
  }

  function handleMouseLeave() {
    x.set(0)
    y.set(0)
  }

  function handleClick(e: MouseEvent<HTMLElement>) {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const id = Date.now()
    setRipples((prev) => [...prev, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }])
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id))
    }, 650)
  }

  return (
    <motion.article
      ref={cardRef}
      className="project-card group relative overflow-hidden rounded-xl2 border border-border bg-surface shadow-premium transition-all duration-300 hover:border-indigo-500/50 select-none flex flex-col justify-between"
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
    >
      {/* Electric Indigo aura glow ring matching ghost MagneticButton */}
      <span className="pointer-events-none absolute inset-0 rounded-xl2 opacity-0 shadow-[0_0_0_1px_rgba(99,102,241,0.5),0_0_24px_4px_rgba(99,102,241,0.2)] transition-opacity duration-300 group-hover:opacity-100" />

      {/* Ripple effect */}
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          className="pointer-events-none absolute rounded-full bg-white/30 mix-blend-overlay z-20"
          style={{ left: r.x, top: r.y, translateX: '-50%', translateY: '-50%' }}
          initial={{ width: 0, height: 0, opacity: 0.6 }}
          animate={{ width: 400, height: 400, opacity: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        />
      ))}

      <div>
        <div
          className="flex h-[180px] items-center justify-center border-b border-ink/10 relative z-10"
          style={{
            backgroundImage:
              'radial-gradient(120% 140% at 12% 0%, rgba(99, 102, 241, 0.18) 0%, transparent 60%)',
          }}
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
            {project.title} — System Architecture
          </span>
        </div>

        <div className="p-6 sm:p-7 relative z-10">
          <div className="flex flex-col gap-1">
            <h3 className="font-display text-2xl font-bold tracking-tight text-ink flex items-center gap-2 flex-wrap">
              {project.title} — <HeadingHighlight>{project.subtitle}</HeadingHighlight>
            </h3>
          </div>

          <p className="mt-3.5 text-[15px] leading-[1.8] text-ink-dim font-normal">
            {project.description}
          </p>

          <ul className="mt-5 space-y-2">
            {project.features.map((f) => (
              <li key={f} className="relative pl-4 text-[13.5px] leading-snug text-ink-dim font-medium">
                <span className="absolute left-0 top-[7px] h-1.5 w-1.5 rounded-[2px] bg-gradient-to-br from-[#6366F1] to-[#0EA5E9]" />
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((key) => {
              const tech = TECH_MAP[key]
              if (!tech) return null
              const Icon = tech.Icon
              return (
                <span
                  key={key}
                  className="flex items-center gap-1.5 rounded-md border border-ink/15 bg-surface/10 px-2.5 py-1.5 font-mono text-[11px] text-ink font-medium tracking-[0.02em] transition-colors group-hover:border-indigo-500/30"
                  title={tech.label}
                >
                  <Icon size={13} style={{ color: tech.color === '#FFFFFF' ? undefined : tech.color }} />
                  {tech.label}
                </span>
              )
            })}
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-7 pt-0 relative z-10">
        <div className="flex gap-3">
          <MagneticButton href={project.githubUrl} variant="ghost" icon={<FiGithub size={14} />}>
            Code Repository
          </MagneticButton>
          <MagneticButton href={project.liveUrl} variant="primary" icon={<FiArrowUpRight size={14} />}>
            Live Demo
          </MagneticButton>
        </div>
      </div>
    </motion.article>
  )
}
