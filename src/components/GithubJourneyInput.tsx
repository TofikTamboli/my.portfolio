import { useState, useRef, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SiGithub } from 'react-icons/si'
import { FiArrowRight, FiCheck, FiX, FiAlertCircle } from 'react-icons/fi'
import { TbSparkles } from 'react-icons/tb'
import { fetchGithubData, type FullGithubData } from '../services/githubService'
import GithubStorySlideshow from './GithubStorySlideshow'

export default function GithubJourneyInput() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [githubUrl, setGithubUrl] = useState('')
  const [status, setStatus] = useState<'idle' | 'analyzing' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [fetchedData, setFetchedData] = useState<FullGithubData | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleButtonClick = () => {
    setIsExpanded(true)
    setTimeout(() => {
      inputRef.current?.focus()
    }, 150)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const url = githubUrl.trim()
    if (!url) return

    setStatus('analyzing')
    setErrorMessage('')

    try {
      const data = await fetchGithubData(url)
      setFetchedData(data)
      setStatus('success')
    } catch (err: any) {
      console.error(err)
      setStatus('error')
      setErrorMessage(err.message || 'GitHub user not found. Try another username.')
    }
  }

  const handleCloseStory = () => {
    setFetchedData(null)
    setStatus('idle')
    setIsExpanded(false)
    setGithubUrl('')
  }

  return (
    <div className="mt-8 flex justify-center w-full">
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 350, damping: 26 }}
        className="relative flex items-center justify-center w-full max-w-4xl"
      >
        <AnimatePresence mode="wait">
          {fetchedData ? (
            <motion.div
              key="slideshow-container"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="w-full"
            >
              <GithubStorySlideshow data={fetchedData} onClose={handleCloseStory} />
            </motion.div>
          ) : !isExpanded ? (
            <motion.button
              key="button"
              layoutId="github-journey-morph"
              onClick={handleButtonClick}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-indigo-500/40 bg-surface/10 px-7 py-3 text-sm font-semibold text-ink backdrop-blur-md shadow-indigo transition-colors duration-300 hover:border-indigo-500 hover:bg-surface/20 select-none cursor-pointer"
            >
              {/* Outer indigo glow ring */}
              <span className="pointer-events-none absolute inset-0 rounded-full opacity-0 shadow-[0_0_0_1px_rgba(99,102,241,0.6),0_0_20px_4px_rgba(99,102,241,0.25)] transition-opacity duration-300 group-hover:opacity-100" />
              
              <SiGithub size={17} className="text-indigo-primary transition-transform duration-300 group-hover:scale-110" />
              <span className="relative z-10 font-display">My Github Journey</span>
              <TbSparkles size={16} className="text-cyber-blue animate-pulse" />
            </motion.button>
          ) : (
            <motion.div
              key="input-container"
              className="w-full flex flex-col items-center gap-2"
            >
              <motion.form
                layoutId="github-journey-morph"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 350, damping: 26 }}
                className="group relative flex w-full max-w-xl items-center rounded-full border border-indigo-500/50 bg-surface/15 p-1.5 backdrop-blur-xl shadow-[0_0_30px_rgba(99,102,241,0.2)] focus-within:border-indigo-500 focus-within:shadow-[0_0_35px_rgba(99,102,241,0.35)] transition-all duration-300"
              >
                {/* Left GitHub Icon */}
                <div className="ml-3.5 flex items-center justify-center text-indigo-primary">
                  <SiGithub size={20} />
                </div>

                {/* Input field */}
                <input
                  ref={inputRef}
                  type="text"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="Paste your github url"
                  className="w-full bg-transparent px-4 py-2 text-sm text-ink placeholder-ink-faint focus:outline-none font-mono"
                />

                {/* Action / Send button */}
                <div className="flex items-center gap-1.5 mr-1">
                  {status === 'analyzing' ? (
                    <div className="flex items-center gap-2 rounded-full bg-indigo-500/20 px-4 py-2 font-mono text-[12px] font-medium text-indigo-primary">
                      <span className="h-2 w-2 rounded-full bg-indigo-primary animate-ping" />
                      Analyzing Telemetry...
                    </div>
                  ) : status === 'success' ? (
                    <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3.5 py-2 font-mono text-[12px] font-medium text-emerald-400">
                      <FiCheck size={14} />
                      Connected!
                    </div>
                  ) : (
                    <button
                      type="submit"
                      disabled={!githubUrl.trim()}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-[#6366F1] to-[#0EA5E9] text-white font-bold transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-40 disabled:hover:scale-100 cursor-pointer shadow-indigo"
                    >
                      <FiArrowRight size={16} />
                    </button>
                  )}

                  {/* Close Morph Button */}
                  <button
                    type="button"
                    onClick={() => {
                      setIsExpanded(false)
                      setStatus('idle')
                      setErrorMessage('')
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-ink-faint hover:bg-surface/20 hover:text-ink transition-colors cursor-pointer"
                    title="Close input"
                  >
                    <FiX size={15} />
                  </button>
                </div>
              </motion.form>

              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-1.5 text-xs font-mono text-rose-400 mt-1"
                >
                  <FiAlertCircle size={14} />
                  {errorMessage}
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
