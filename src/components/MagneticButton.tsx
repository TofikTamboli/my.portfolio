import { useRef, useState, type ReactNode, type MouseEvent } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

interface RippleState {
  id: number
  x: number
  y: number
}

interface MagneticButtonProps {
  href: string
  children: ReactNode
  variant?: 'primary' | 'gold' | 'ghost'
  icon?: ReactNode
}

export default function MagneticButton({ href, children, variant = 'ghost', icon }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [ripples, setRipples] = useState<RippleState[]>([])

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 200, damping: 14, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 200, damping: 14, mass: 0.4 })

  function handleMouseMove(e: MouseEvent<HTMLAnchorElement>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const relX = e.clientX - rect.left - rect.width / 2
    const relY = e.clientY - rect.top - rect.height / 2
    x.set(relX * 0.28)
    y.set(relY * 0.5)
  }

  function handleMouseLeave() {
    x.set(0)
    y.set(0)
  }

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const id = Date.now()
    setRipples((prev) => [...prev, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }])
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id))
    }, 650)
  }

  const isPrimary = variant === 'primary' || variant === 'gold'

  const base =
    'relative inline-flex items-center gap-2 overflow-hidden rounded-full px-5 py-2.5 text-[13px] font-semibold select-none'
  const styles =
    isPrimary
      ? 'bg-gradient-to-r from-[#6366F1] to-[#4F46E5] hover:from-[#4F46E5] hover:to-[#0EA5E9] text-white shadow-[0_10px_25px_-5px_rgba(99,102,241,0.4)]'
      : 'border border-ink/15 bg-surface/5 text-ink backdrop-blur-md'

  return (
    <motion.a
      ref={ref}
      href={href}
      target={href === '#' ? undefined : '_blank'}
      rel="noreferrer"
      className={`${base} ${styles} group`}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleClick}
      whileHover={{ scale: 1.045 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
    >
      {!isPrimary && (
        <span className="pointer-events-none absolute inset-0 rounded-full opacity-0 shadow-[0_0_0_1px_rgba(99,102,241,0.6),0_0_18px_2px_rgba(99,102,241,0.25)] transition-opacity duration-300 group-hover:opacity-100" />
      )}
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon && (
          <motion.span
            className="inline-flex"
            initial={{ x: 0 }}
            whileHover={{ x: 3 }}
            transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          >
            {icon}
          </motion.span>
        )}
      </span>
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          className="pointer-events-none absolute rounded-full bg-white/40 mix-blend-overlay"
          style={{ left: r.x, top: r.y, translateX: '-50%', translateY: '-50%' }}
          initial={{ width: 0, height: 0, opacity: 0.6 }}
          animate={{ width: 160, height: 160, opacity: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        />
      ))}
    </motion.a>
  )
}
