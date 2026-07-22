import { useLayoutEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface RevealProps {
  children: ReactNode
  className?: string
  y?: number
  delay?: number
  blur?: boolean
  as?: 'div' | 'section'
}

export default function Reveal({ children, className = '', y = 28, delay = 0, blur = false, as = 'div' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const Tag = as as 'div'

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y, opacity: 0, filter: blur ? 'blur(8px)' : 'blur(0px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.9,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        },
      )
    })
    return () => ctx.revert()
  }, [y, delay, blur])

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
