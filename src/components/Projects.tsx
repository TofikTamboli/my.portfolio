import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Reveal from './Reveal'
import ProjectCard from './ProjectCard'
import { projects } from '../data/projects'
import Highlight, { HeadingHighlight } from './Highlight'

gsap.registerPlugin(ScrollTrigger)

export default function Projects() {
  const gridRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = gridRef.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-card',
        { y: 40, opacity: 0, filter: 'blur(6px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.14,
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        },
      )
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section id="projects" className="px-6 pt-10 pb-24 sm:pt-12 sm:pb-28">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-14 max-w-xl">
          <span className="eyebrow">02 — Projects</span>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Selected <HeadingHighlight>Work & AI Applications</HeadingHighlight>
          </h2>
          <p className="mt-3 text-[16px] leading-[1.8] text-ink-dim font-normal">
            Production-ready systems combining <Highlight>Full Stack architecture</Highlight> with cutting-edge{' '}
            <Highlight>AI integrations</Highlight>.
          </p>
        </Reveal>

        <div ref={gridRef} className="grid grid-cols-1 gap-7 lg:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
