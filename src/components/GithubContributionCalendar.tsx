import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SiGithub } from 'react-icons/si'
import { FiTrendingUp, FiCalendar } from 'react-icons/fi'
import { FaFire } from 'react-icons/fa6'
import { fetchGithubData, type FullGithubData, type ContributionDay } from '../services/githubService'
import { useTheme } from '../hooks/useTheme'

interface GithubContributionCalendarProps {
  initialData?: FullGithubData | null
  username?: string
}

interface TooltipState {
  x: number
  y: number
  placement: 'above' | 'below'
}

export default function GithubContributionCalendar({
  initialData,
  username = 'TofikTamboli',
}: GithubContributionCalendarProps) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const cardRef = useRef<HTMLDivElement>(null)

  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null)
  const [tooltipState, setTooltipState] = useState<TooltipState>({ x: 0, y: 0, placement: 'above' })
  const [liveData, setLiveData] = useState<FullGithubData | null>(initialData || null)
  const [loading, setLoading] = useState(!initialData)

  useEffect(() => {
    let isMounted = true

    if (initialData) {
      setLiveData(initialData)
      setLoading(false)
      return
    }

    setLoading(true)

    fetchGithubData(username)
      .then((data) => {
        if (isMounted) {
          setLiveData(data)
          setLoading(false)
        }
      })
      .catch((err) => {
        console.error('Failed to load GitHub contribution data:', err)
        if (isMounted) setLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [initialData, username])

  const monthLabels = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ]

  const contribs = liveData?.contributions
  const profile = liveData?.profile

  // Official GitHub green color palette per level
  const getSquareStyle = (level: 0 | 1 | 2 | 3 | 4) => {
    if (isDark) {
      switch (level) {
        case 4:
          return 'bg-[#39D353] border-[#39D353] shadow-[0_0_8px_rgba(57,211,83,0.6)]'
        case 3:
          return 'bg-[#26A641] border-[#26A641] shadow-[0_0_4px_rgba(38,166,65,0.4)]'
        case 2:
          return 'bg-[#006D32] border-[#006D32]'
        case 1:
          return 'bg-[#0E4429] border-[#0E4429]'
        case 0:
        default:
          return 'bg-[#161B22] border-[#21262D]'
      }
    } else {
      switch (level) {
        case 4:
          return 'bg-[#216E39] border-[#216E39] shadow-[0_0_6px_rgba(33,110,57,0.5)]'
        case 3:
          return 'bg-[#30A14E] border-[#30A14E]'
        case 2:
          return 'bg-[#40C463] border-[#40C463]'
        case 1:
          return 'bg-[#9BE9A8] border-[#9BE9A8]'
        case 0:
        default:
          return 'bg-[#EBEDF0] border-[#E1E4E8]'
      }
    }
  }

  // Handle smart clamped tooltip positioning relative to cardRef container
  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>, day: ContributionDay) => {
    const cardEl = cardRef.current
    if (!cardEl) return

    const cardRect = cardEl.getBoundingClientRect()
    const squareRect = e.currentTarget.getBoundingClientRect()

    const relX = squareRect.left + squareRect.width / 2 - cardRect.left
    const relY = squareRect.top - cardRect.top

    // Dynamic flip if near container top edge
    const placement: 'above' | 'below' = relY < 48 ? 'below' : 'above'
    const targetY = placement === 'above' ? relY - 8 : squareRect.bottom - cardRect.top + 8

    // Clamp relative X inside container boundaries with padding
    const clampedX = Math.max(90, Math.min(relX, cardRect.width - 90))

    setTooltipState({
      x: clampedX,
      y: targetY,
      placement,
    })
    setHoveredDay(day)
  }

  return (
    <div
      ref={cardRef}
      className="relative overflow-visible rounded-xl2 border border-ink/15 bg-surface/5 p-5 sm:p-7 backdrop-blur-md transition-colors duration-300 hover:border-indigo-500/40"
    >
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-primary shrink-0 overflow-hidden border border-indigo-500/30">
            {profile?.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <SiGithub size={20} />
            )}
          </div>
          <div>
            <h3 className="font-display text-base font-bold sm:text-lg flex items-center gap-2">
              GitHub Contribution Activity
            </h3>
            <p className="font-mono text-[12px] text-ink-dim">
              {loading ? (
                <span className="animate-pulse text-indigo-primary font-semibold">Connecting live GitHub telemetry...</span>
              ) : (
                <>
                  <strong className="text-ink">{profile?.name || username}</strong> —{' '}
                  {(contribs?.total || 0).toLocaleString()} contributions in the last year
                </>
              )}
            </p>
          </div>
        </div>

        {/* Stats Pills */}
        <div className="flex items-center gap-2 font-mono text-[11.5px]">
          <div className="flex items-center gap-1.5 rounded-lg border border-ink/10 bg-surface/10 px-3 py-1.5 text-ink-dim">
            <FaFire size={13} className="text-indigo-primary" />
            <span>Streak: <strong className="text-ink">{contribs?.currentStreak || 0} days</strong></span>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg border border-ink/10 bg-surface/10 px-3 py-1.5 text-ink-dim hidden sm:flex">
            <FiTrendingUp size={13} className="text-cyber-blue" />
            <span>Best: <strong className="text-ink">{contribs?.longestStreak || 0} days</strong></span>
          </div>
        </div>
      </div>

      {/* Contribution Grid Container */}
      <div className="mt-5 overflow-x-auto pb-2 scrollbar-none">
        <div className="min-w-[660px]">
          {/* Months header */}
          <div className="ml-7 flex font-mono text-[10px] text-ink-faint mb-2 justify-between pr-2">
            {monthLabels.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>

          <div className="flex items-start gap-1">
            {/* Days of week labels */}
            <div className="flex flex-col justify-between font-mono text-[9px] text-ink-faint h-[98px] pr-2 select-none">
              <span>Mon</span>
              <span>Wed</span>
              <span>Fri</span>
            </div>

            {/* Grid matrix of 52 weeks */}
            <div className="flex flex-1 gap-1">
              {contribs?.weeks && contribs.weeks.length > 0 ? (
                contribs.weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1">
                    {week.map((day) => (
                      <motion.div
                        key={day.date}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{
                          delay: (wIdx * 7) * 0.0003,
                          duration: 0.15,
                        }}
                        className={`h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-[2.5px] border cursor-pointer transition-all duration-150 ${getSquareStyle(
                          day.level
                        )}`}
                        onMouseEnter={(e) => handleMouseEnter(e, day)}
                        onMouseLeave={() => setHoveredDay(null)}
                      />
                    ))}
                  </div>
                ))
              ) : (
                <div className="h-[98px] flex items-center justify-center w-full font-mono text-xs text-indigo-primary animate-pulse">
                  Rendering contribution activity matrix...
                </div>
              )}
            </div>
          </div>

          {/* Footer Legend */}
          <div className="mt-4 flex items-center justify-between text-[11px] font-mono text-ink-faint">
            <span className="flex items-center gap-1.5">
              <FiCalendar size={12} />
              Real-time GitHub activity pipeline
            </span>
            <div className="flex items-center gap-1.5">
              <span>Less</span>
              <span className={`h-2.5 w-2.5 rounded-[2px] border ${isDark ? 'bg-[#161B22] border-[#21262D]' : 'bg-[#EBEDF0] border-[#E1E4E8]'}`} />
              <span className={`h-2.5 w-2.5 rounded-[2px] border ${isDark ? 'bg-[#0E4429] border-[#0E4429]' : 'bg-[#9BE9A8] border-[#9BE9A8]'}`} />
              <span className={`h-2.5 w-2.5 rounded-[2px] border ${isDark ? 'bg-[#006D32] border-[#006D32]' : 'bg-[#40C463] border-[#40C463]'}`} />
              <span className={`h-2.5 w-2.5 rounded-[2px] border ${isDark ? 'bg-[#26A641] border-[#26A641]' : 'bg-[#30A14E] border-[#30A14E]'}`} />
              <span className={`h-2.5 w-2.5 rounded-[2px] border ${isDark ? 'bg-[#39D353] border-[#39D353]' : 'bg-[#216E39] border-[#216E39]'}`} />
              <span>More</span>
            </div>
          </div>
        </div>
      </div>

      {/* Smart Container-Clamped Hover Tooltip */}
      <AnimatePresence>
        {hoveredDay && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: tooltipState.placement === 'above' ? 4 : -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className={`absolute z-50 pointer-events-none -translate-x-1/2 rounded-lg border px-3 py-1.5 text-[11.5px] font-mono shadow-xl backdrop-blur-md whitespace-nowrap ${
              tooltipState.placement === 'above' ? '-translate-y-full' : 'translate-y-0'
            } ${
              isDark
                ? 'bg-[#0d1117]/95 border-[#30363d] text-white shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
                : 'bg-white/95 border-[#e1e4e8] text-gray-900 shadow-[0_10px_30px_rgba(0,0,0,0.12)]'
            }`}
            style={{ left: tooltipState.x, top: tooltipState.y }}
          >
            <span className="font-bold text-[#39D353] dark:text-[#39D353]">
              {hoveredDay.count} {hoveredDay.count === 1 ? 'contribution' : 'contributions'}
            </span>{' '}
            on{' '}
            {new Date(hoveredDay.date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
