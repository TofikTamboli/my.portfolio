import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SiGithub } from 'react-icons/si'
import {
  FiChevronRight,
  FiChevronLeft,
  FiX,
  FiStar,
  FiGitCommit,
  FiUsers,
  FiBookOpen,
  FiCalendar,
  FiCheckCircle,
  FiExternalLink,
} from 'react-icons/fi'
import { FaCodeFork } from 'react-icons/fa6'
import type { FullGithubData } from '../services/githubService'
import GithubContributionCalendar from './GithubContributionCalendar'

interface GithubStorySlideshowProps {
  data: FullGithubData
  onClose: () => void
}

const TOTAL_SLIDES = 6

export default function GithubStorySlideshow({ data, onClose }: GithubStorySlideshowProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [direction, setDirection] = useState(1)

  const { profile, topRepos, events, languages, summary } = data

  const nextSlide = () => {
    if (currentSlide < TOTAL_SLIDES - 1) {
      setDirection(1)
      setCurrentSlide((prev) => prev + 1)
    } else {
      onClose()
    }
  }

  const prevSlide = () => {
    if (currentSlide > 0) {
      setDirection(-1)
      setCurrentSlide((prev) => prev - 1)
    }
  }

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
    }),
  }

  return (
    <div className="relative w-full max-w-3xl mx-auto rounded-2xl border border-indigo-500/40 bg-surface/10 p-4 sm:p-5 backdrop-blur-xl shadow-[0_0_30px_rgba(99,102,241,0.2)] transition-all duration-300">
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-ink/10 pb-2.5 mb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-primary shrink-0">
            <SiGithub size={15} />
          </div>
          <h4 className="font-display text-xs sm:text-sm font-bold text-ink truncate">
            {profile.name} <span className="text-ink-dim font-mono">(@{profile.login})</span>
          </h4>
        </div>

        {/* Carousel Controls */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-1">
            {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation()
                  setDirection(idx > currentSlide ? 1 : -1)
                  setCurrentSlide(idx)
                }}
                className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentSlide
                    ? 'w-5 bg-gradient-to-r from-[#6366F1] to-[#0EA5E9]'
                    : 'w-1 bg-ink/20 dark:bg-white/20 hover:bg-indigo-500/40'
                }`}
                title={`Slide ${idx + 1}`}
              />
            ))}
          </div>

          <span className="font-mono text-[10.5px] text-ink-faint hidden sm:inline">
            {currentSlide + 1}/{TOTAL_SLIDES}
          </span>

          <button
            onClick={onClose}
            className="flex h-6 w-6 items-center justify-center rounded-full text-ink-faint hover:bg-surface/20 hover:text-ink transition-colors cursor-pointer"
            title="Close"
          >
            <FiX size={14} />
          </button>
        </div>
      </div>

      {/* Main Slide Card Area */}
      <div
        onClick={nextSlide}
        className="min-h-[220px] sm:min-h-[240px] cursor-pointer relative flex flex-col justify-center select-none"
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            className="w-full"
          >
            {/* CARD 1: PROFILE */}
            {currentSlide === 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-3.5">
                  <img
                    src={profile.avatarUrl}
                    alt={profile.name}
                    className="h-14 w-14 rounded-xl border border-indigo-500/40 object-cover shadow-sm shrink-0"
                  />
                  <div className="min-w-0">
                    <h2 className="font-display text-lg sm:text-xl font-bold text-ink leading-tight truncate">
                      {profile.name}
                    </h2>
                    <p className="text-xs text-ink-dim line-clamp-1 leading-snug mt-0.5">
                      {profile.bio}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                  <div className="rounded-lg border border-ink/10 bg-surface/10 p-2.5 text-center">
                    <FiUsers size={14} className="mx-auto text-indigo-primary mb-0.5" />
                    <span className="font-mono text-sm font-bold text-ink">{profile.followers}</span>
                    <p className="font-mono text-[9.5px] text-ink-dim uppercase">Followers</p>
                  </div>
                  <div className="rounded-lg border border-ink/10 bg-surface/10 p-2.5 text-center">
                    <FiBookOpen size={14} className="mx-auto text-cyber-blue mb-0.5" />
                    <span className="font-mono text-sm font-bold text-ink">{profile.publicRepos}</span>
                    <p className="font-mono text-[9.5px] text-ink-dim uppercase">Repositories</p>
                  </div>
                  <div className="rounded-lg border border-ink/10 bg-surface/10 p-2.5 text-center">
                    <FiUsers size={14} className="mx-auto text-indigo-primary mb-0.5" />
                    <span className="font-mono text-sm font-bold text-ink">{profile.following}</span>
                    <p className="font-mono text-[9.5px] text-ink-dim uppercase">Following</p>
                  </div>
                  <div className="rounded-lg border border-ink/10 bg-surface/10 p-2.5 text-center">
                    <FiCalendar size={14} className="mx-auto text-cyber-blue mb-0.5" />
                    <span className="font-mono text-xs font-bold text-ink block mt-0.5">
                      {new Date(profile.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                    <p className="font-mono text-[9.5px] text-ink-dim uppercase">Joined</p>
                  </div>
                </div>
              </div>
            )}

            {/* CARD 2: CONTRIBUTION */}
            {currentSlide === 1 && (
              <div>
                <GithubContributionCalendar initialData={data} username={profile.login} />
              </div>
            )}

            {/* CARD 3: REPOSITORY GRID (2x2) */}
            {currentSlide === 2 && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-ink">Top Repositories</h3>
                  <span className="font-mono text-[10px] text-indigo-primary font-medium">
                    {topRepos.length} featured
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {topRepos.slice(0, 4).map((repo) => (
                    <div
                      key={repo.id}
                      className="rounded-lg border border-ink/10 bg-surface/10 p-2.5 transition-colors hover:border-indigo-500/40"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="font-mono text-xs font-bold text-ink truncate max-w-[70%]">
                          {repo.name}
                        </h4>
                        <div className="flex items-center gap-1.5 text-[10.5px] font-mono text-ink-dim">
                          <span className="flex items-center gap-0.5 text-indigo-primary">
                            <FiStar size={10} /> {repo.stars}
                          </span>
                          <span className="flex items-center gap-0.5">
                            <FaCodeFork size={9} /> {repo.forks}
                          </span>
                        </div>
                      </div>
                      <p className="mt-1 text-[10.5px] text-ink-dim line-clamp-1 leading-tight">
                        {repo.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CARD 4: TECHNOLOGY DISTRIBUTION */}
            {currentSlide === 3 && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-ink">Technology Distribution</h3>
                  <span className="font-mono text-[10px] text-indigo-primary font-medium">Code languages</span>
                </div>

                <div className="space-y-2 max-w-lg mx-auto">
                  {languages.map((lang) => (
                    <div key={lang.language} className="space-y-0.5">
                      <div className="flex justify-between font-mono text-[11px] text-ink font-medium">
                        <span className="flex items-center gap-1.5">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: lang.color }}
                          />
                          {lang.language}
                        </span>
                        <span>{lang.percentage}% ({lang.count})</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink/10 dark:bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${lang.percentage}%` }}
                          transition={{ duration: 0.7, ease: 'easeOut' }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: lang.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CARD 5: ACTIVITY */}
            {currentSlide === 4 && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-ink">Recent Activity</h3>
                  <span className="font-mono text-[10px] text-indigo-primary font-medium">Live commit log</span>
                </div>

                <div className="space-y-1.5 max-h-[190px] overflow-y-auto pr-0.5">
                  {events.slice(0, 4).map((ev) => (
                    <div
                      key={ev.id}
                      className="flex items-center justify-between gap-2 rounded-lg border border-ink/10 bg-surface/10 p-2 text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="flex h-6 w-6 items-center justify-center rounded bg-indigo-500/10 text-indigo-primary shrink-0">
                          <FiGitCommit size={12} />
                        </div>
                        <div className="min-w-0">
                          <span className="font-mono text-[11.5px] font-bold text-ink block truncate">{ev.repoName}</span>
                          <span className="text-ink-dim truncate block text-[10.5px]">{ev.detail}</span>
                        </div>
                      </div>
                      <span className="font-mono text-[9.5px] text-ink-faint shrink-0">
                        {new Date(ev.date).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CARD 6: SUMMARY */}
            {currentSlide === 5 && (
              <div className="space-y-2.5">
                <h3 className="font-display text-base font-bold text-ink leading-snug">
                  {summary.headline}
                </h3>

                <p className="text-xs text-ink-dim leading-relaxed font-normal line-clamp-2">
                  {summary.summaryText}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-0.5">
                  {summary.primaryStrengths.map((str, i) => (
                    <div key={i} className="flex items-center gap-1.5 rounded-md border border-ink/10 bg-surface/10 px-2.5 py-1 text-[11px] text-ink font-medium">
                      <FiCheckCircle size={12} className="text-indigo-primary shrink-0" />
                      {str}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer Bar */}
      <div className="mt-3 flex items-center justify-between border-t border-ink/10 pt-2.5 text-xs font-mono">
        <button
          onClick={(e) => {
            e.stopPropagation()
            prevSlide()
          }}
          disabled={currentSlide === 0}
          className="flex items-center gap-1 text-ink-dim hover:text-ink disabled:opacity-30 disabled:hover:text-ink-dim cursor-pointer"
        >
          <FiChevronLeft size={14} /> Prev
        </button>

        <div className="flex items-center gap-2">
          <a
            href={profile.htmlUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1 text-indigo-primary hover:underline text-[10.5px]"
          >
            GitHub <FiExternalLink size={10} />
          </a>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation()
            nextSlide()
          }}
          className="flex items-center gap-1 font-bold text-indigo-primary hover:underline cursor-pointer text-xs"
        >
          {currentSlide === TOTAL_SLIDES - 1 ? 'Finish' : 'Next'} <FiChevronRight size={14} />
        </button>
      </div>
    </div>
  )
}
