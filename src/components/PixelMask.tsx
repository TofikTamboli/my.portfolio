import { useEffect, useRef } from 'react'
import { useTheme } from '../hooks/useTheme'

// Ultra-smooth cosine ease for calm, luxurious motion
function smoothLuxuryEase(t: number): number {
  return 0.5 * (1 - Math.cos(Math.PI * t))
}

// Generate smooth cubic Bezier spline path for a closed loop of 2D points
function getSmoothClosedPath(points: { x: number; y: number }[]): string {
  const n = points.length
  if (n < 3) return ''

  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`

  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n]
    const p1 = points[i]
    const p2 = points[(i + 1) % n]
    const p3 = points[(i + 2) % n]

    // Smooth cubic bezier control points calculation
    const k = 0.25
    const cp1x = p1.x + (p2.x - p0.x) * k
    const cp1y = p1.y + (p2.y - p0.y) * k
    const cp2x = p2.x - (p3.x - p1.x) * k
    const cp2y = p2.y - (p3.y - p1.y) * k

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`
  }

  return d + ' Z'
}

export default function PixelMask() {
  const { isTransitioning, transitionOrigin } = useTheme()
  const rAF = useRef<number | null>(null)

  useEffect(() => {
    if (!isTransitioning || !transitionOrigin || typeof window === 'undefined') return

    const width = Math.ceil(window.innerWidth)
    const height = Math.ceil(window.innerHeight)
    const isMobile = width < 768

    // Center origin from live button bounding box
    const cx = transitionOrigin.x
    const cy = transitionOrigin.y

    // Distance to farthest corner of screen
    const maxDist = Math.hypot(
      Math.max(cx, width - cx),
      Math.max(cy, height - cy)
    )

    // Dynamic duration and particle count optimization for mobile devices
    const TOTAL_DURATION_MS = isMobile ? 2400 : 3200
    const NUM_POINTS = isMobile ? 18 : 36
    const startTime = performance.now()

    const animate = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(1, elapsed / TOTAL_DURATION_MS)

      // Smooth cosine easing
      const p = smoothLuxuryEase(progress)
      
      // Base radius expanding outward to completely cover the screen (+ safety padding)
      const baseRadius = p * (maxDist + 60)

      let maskUrl = ''

      if (baseRadius <= 0) {
        maskUrl = 'none'
      } else {
        const points: { x: number; y: number }[] = []

        for (let i = 0; i < NUM_POINTS; i++) {
          const theta = (i / NUM_POINTS) * Math.PI * 2
          
          // Subtle organic fluid curvature on the outer boundary only
          const w1 = Math.sin(3 * theta + progress * 3.5) * 0.025
          const w2 = Math.cos(5 * theta - progress * 2.2) * 0.015
          
          const rTheta = Math.max(0, baseRadius * (1 + w1 + w2))
          const px = cx + Math.cos(theta) * rTheta
          const py = cy + Math.sin(theta) * rTheta

          points.push({ x: px, y: py })
        }

        const pathData = getSmoothClosedPath(points)
        const svgString = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><path d="${pathData}" fill="white"/></svg>`
        
        maskUrl = `url("data:image/svg+xml,${encodeURIComponent(svgString)}")`
      }

      document.documentElement.style.setProperty('--vt-mask', maskUrl)

      if (progress < 1) {
        rAF.current = requestAnimationFrame(animate)
      } else {
        // Final solid mask frame covering entire viewport
        const fullSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="white"/></svg>`
        document.documentElement.style.setProperty(
          '--vt-mask',
          `url("data:image/svg+xml,${encodeURIComponent(fullSvg)}")`
        )
      }
    }

    rAF.current = requestAnimationFrame(animate)

    return () => {
      if (rAF.current) cancelAnimationFrame(rAF.current)
    }
  }, [isTransitioning, transitionOrigin])

  return null
}
