import { createContext, useContext, useEffect, useState, useCallback, type ReactNode, createElement } from 'react'
import { flushSync } from 'react-dom'

type Theme = 'light' | 'dark'

interface TransitionOrigin {
  x: number
  y: number
}

interface ThemeContextValue {
  theme: Theme
  toggleTheme: (origin?: TransitionOrigin) => void
  isTransitioning: boolean
  transitionOrigin: TransitionOrigin | null
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark'
  const stored = localStorage.getItem('theme') as Theme | null
  if (stored === 'light' || stored === 'dark') return stored
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  return systemDark ? 'dark' : 'light'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [transitionOrigin, setTransitionOrigin] = useState<TransitionOrigin | null>(null)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  // Follow system changes only if the user hasn't explicitly chosen yet
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem('theme-explicit')) {
        setTheme(e.matches ? 'dark' : 'light')
      }
    }
    media.addEventListener('change', handler)
    return () => media.removeEventListener('change', handler)
  }, [])

  const toggleTheme = useCallback((origin?: TransitionOrigin) => {
    localStorage.setItem('theme-explicit', '1')
    const next: Theme = theme === 'dark' ? 'light' : 'dark'

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced || !origin || !(document as any).startViewTransition) {
      setTheme(next)
      return
    }

    // Prepare state for PixelMask
    document.documentElement.classList.add('theme-transitioning')

    const transition = (document as any).startViewTransition(() => {
      flushSync(() => {
        setTheme(next)
        setTransitionOrigin(origin)
        setIsTransitioning(true)
      })
    })

    transition.finished.then(() => {
      document.documentElement.classList.remove('theme-transitioning')
      setIsTransitioning(false)
      setTransitionOrigin(null)
    })
  }, [theme])

  return createElement(ThemeContext.Provider, {
    value: { theme, toggleTheme, isTransitioning, transitionOrigin }
  }, children)
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider')
  return ctx
}
