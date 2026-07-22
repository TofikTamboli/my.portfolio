import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import HeroBackground from './HeroBackground'
import MagneticButton from './MagneticButton'
import Highlight, { HeadingHighlight } from './Highlight'

export default function Hero() {
  const rootRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo(
        '.hero-name',
        { y: 24, opacity: 0, filter: 'blur(10px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.9 },
        0.1,
      )
        .fromTo('.hero-role', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.32)
        .fromTo(
          '.hero-headline',
          { y: 18, opacity: 0, filter: 'blur(6px)' },
          { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.8 },
          0.46,
        )
        .fromTo('.hero-sub', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.62)
        .fromTo('.hero-cta', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.76)
        .fromTo('.scroll-cue', { opacity: 0 }, { opacity: 1, duration: 0.6 }, 1.0)
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pb-20 pt-32 text-center sm:px-6"
    >
      <HeroBackground />

      <div className="relative z-10 mx-auto max-w-3xl">
        <h1 className="hero-name bg-gradient-to-b from-ink via-ink to-ink-dim bg-clip-text font-display text-[36px] font-extrabold leading-[1.05] tracking-tight text-transparent sm:text-[64px] lg:text-[84px]">
          Tofik Tamboli
        </h1>

        <div className="hero-role mt-4 flex flex-wrap items-center justify-center gap-2 font-mono text-xs tracking-[0.08em] text-ink-dim sm:text-base">
          <span>Full Stack Developer +</span>
          <HeadingHighlight>AI Agent Builder</HeadingHighlight>
        </div>

        <h2 className="hero-headline mx-auto mt-7 max-w-2xl font-display text-lg font-bold leading-snug tracking-tight text-ink sm:text-2xl lg:text-[30px]">
          Building Intelligent <HeadingHighlight>Full Stack</HeadingHighlight> & <HeadingHighlight>AI Applications</HeadingHighlight>
        </h2>

        <p className="hero-sub mx-auto mt-5 max-w-xl text-[15px] leading-[1.8] text-ink-dim font-normal sm:text-[16px] sm:leading-[1.85]">
          I design and ship full-stack applications with AI at their core — from{' '}
          <Highlight>scalable architectures</Highlight> and <Highlight>Agentic RAG pipelines</Highlight> to polished,
          production-grade interfaces. Focused on clean engineering and products people love using.
        </p>

        <div className="hero-cta mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <MagneticButton href="#projects" variant="primary">
            View <span className="font-bold underline decoration-white/40 underline-offset-2">Projects</span>
          </MagneticButton>
          <MagneticButton href="#about" variant="ghost">
            Explore <span className="font-semibold text-indigo-primary">Skill Stack</span>
          </MagneticButton>
        </div>
      </div>

      <div className="scroll-cue absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-faint">
        <span>Scroll</span>
        <span className="h-6 w-px bg-gradient-to-b from-ink-faint to-transparent" />
      </div>
    </section>
  )
}
