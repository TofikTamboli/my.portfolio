import type { ReactNode } from 'react'

interface HighlightProps {
  children: ReactNode
  className?: string
  underline?: boolean
}

/**
 * Reusable premium text highlight component.
 * Features soft Electric Indigo / Cyber Blue background pill and animated left-to-right underline on hover.
 */
export default function Highlight({ children, className = '', underline = true }: HighlightProps) {
  return (
    <span className={`group/hl relative inline-block font-semibold text-ink dark:text-[#6366F1] ${className}`}>
      <span className="relative z-10 px-1.5 py-0.5 rounded-md bg-indigo-500/10 border border-indigo-500/20 transition-all duration-300 group-hover/hl:bg-indigo-500/20 group-hover/hl:border-indigo-500/40">
        {children}
      </span>
      {underline && (
        <span className="absolute bottom-[1px] left-1 right-1 h-[1.5px] bg-gradient-to-r from-[#6366F1] to-[#0EA5E9] rounded-full transform scale-x-0 transition-transform duration-300 ease-out origin-left group-hover/hl:scale-x-100 z-20" />
      )}
    </span>
  )
}

export function HeadingHighlight({ children, className = '' }: HighlightProps) {
  return (
    <span className={`group/hhl relative inline-block ${className}`}>
      <span className="bg-gradient-to-r from-[#6366F1] via-[#38BDF8] to-[#0EA5E9] bg-clip-text text-transparent font-extrabold px-1">
        {children}
      </span>
      <span className="absolute bottom-[2px] left-1 right-1 h-[2px] bg-gradient-to-r from-[#6366F1] to-[#0EA5E9] rounded-full transform scale-x-75 group-hover/hhl:scale-x-100 transition-transform duration-300 origin-left" />
    </span>
  )
}
