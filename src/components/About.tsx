import { useState } from 'react'
import { motion } from 'framer-motion'
import Reveal from './Reveal'
import { SKILLS_DATA, SKILL_CATEGORIES } from '../data/skillsData'
import GithubContributionCalendar from './GithubContributionCalendar'
import GithubJourneyInput from './GithubJourneyInput'
import Highlight, { HeadingHighlight } from './Highlight'

export default function About() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  const categories = ['All', ...SKILL_CATEGORIES]

  const filteredSkills = selectedCategory === 'All'
    ? SKILLS_DATA
    : SKILLS_DATA.filter((s) => s.category === selectedCategory)

  return (
    <section id="about" className="px-6 pt-24 pb-10 sm:pt-28 sm:pb-12">
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <Reveal className="mb-10 max-w-2xl">
          <span className="eyebrow">01 — Technical Stack</span>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Skill Stack <HeadingHighlight>I Know</HeadingHighlight>
          </h2>
          <p className="mt-3.5 text-[16px] leading-[1.8] text-ink-dim font-normal">
            Technologies and frameworks I leverage for engineering high-performance{' '}
            <Highlight>Full Stack applications</Highlight> and production-grade{' '}
            <Highlight>Agentic AI systems</Highlight>.
          </p>
        </Reveal>

        {/* Skill Category Filter Pills */}
        <Reveal className="mb-8 flex flex-wrap gap-2" delay={0.1}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 font-mono text-[12px] font-medium tracking-[0.03em] transition-all duration-300 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#6366F1] to-[#0EA5E9] text-white shadow-indigo scale-105 font-bold'
                  : 'border border-ink/15 bg-surface/5 text-ink-dim hover:border-indigo-500/40 hover:text-ink'
              }`}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        {/* Skill Badges Layout */}
        <Reveal className="mb-16" delay={0.15}>
          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            {filteredSkills.map((skill) => {
              const Icon = skill.Icon
              const isFeatured = skill.featured

              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -4, scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className={`group relative flex items-center gap-2.5 rounded-full px-4 py-2 text-xs sm:text-[13px] font-medium tracking-[0.03em] backdrop-blur-md transition-all duration-300 select-none cursor-default ${
                    isFeatured
                      ? 'border border-indigo-500/40 bg-surface/10 text-ink shadow-[0_0_12px_rgba(99,102,241,0.2)] hover:border-indigo-500 hover:shadow-[0_0_20px_rgba(99,102,241,0.35)]'
                      : 'border border-ink/15 bg-surface/5 text-ink hover:border-indigo-500/40 hover:bg-surface/10 hover:shadow-[0_0_16px_rgba(99,102,241,0.25)]'
                  }`}
                >
                  <span
                    className="flex items-center justify-center transition-transform duration-300 group-hover:scale-125"
                    style={{ color: skill.color === '#FFFFFF' ? undefined : skill.color }}
                  >
                    <Icon size={16} />
                  </span>
                  <span>{skill.name}</span>
                </motion.div>
              )
            })}
          </div>
        </Reveal>

        {/* GitHub Contribution Activity Section */}
        <Reveal className="mb-10" delay={0.2}>
          <GithubContributionCalendar />
        </Reveal>

        {/* GitHub Journey Button & Interactive Morphing Input */}
        <Reveal delay={0.25}>
          <GithubJourneyInput />
        </Reveal>
      </div>
    </section>
  )
}
