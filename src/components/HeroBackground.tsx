import { useEffect, useRef } from 'react'
import { useTheme } from '../hooks/useTheme'

// Box & Grid Configuration
const BOX_SIZE = 48
const GAP = 8
const STEP = BOX_SIZE + GAP
const CORNER_RADIUS = 10

export default function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  const isDarkRef = useRef(isDark)
  useEffect(() => {
    isDarkRef.current = isDark
  }, [isDark])

  // Mouse tracking for interactive influence
  const mouseRef = useRef({
    x: -1000,
    y: -1000,
    active: false,
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    let animationFrameId: number
    let width = 0
    let height = 0
    let dpr = 1

    let gx = 0
    let gy = 0
    let initializedPosition = false

    const handleResize = () => {
      if (!canvas) return
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height

      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.scale(dpr, dpr)

      if (!initializedPosition) {
        gx = width * 0.5
        gy = height * 0.45
        initializedPosition = true
      }
    }

    const resizeObserver = new ResizeObserver(() => handleResize())
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement)
    }
    handleResize()

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      }
    }

    const handleMouseLeave = () => {
      mouseRef.current.active = false
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)

    let startTime: number | null = null

    const drawRoundRect = (
      context: CanvasRenderingContext2D,
      x: number,
      y: number,
      w: number,
      h: number,
      r: number,
    ) => {
      context.beginPath()
      context.roundRect(x, y, w, h, r)
    }

    const render = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime

      ctx.clearRect(0, 0, width, height)

      const dark = isDarkRef.current
      const glowRadius = Math.max(Math.min(width, height) * 0.38, 260)

      const speed = 0.00038
      const cx = width * 0.5
      const cy = height * 0.45
      const radiusX = width * 0.32
      const radiusY = height * 0.24

      // Lissajous curve for seamless continuous motion
      const autoGx = cx + Math.sin(elapsed * speed * 0.85) * radiusX + Math.sin(elapsed * speed * 1.6) * (width * 0.06)
      const autoGy = cy + Math.cos(elapsed * speed * 0.65) * radiusY + Math.sin(elapsed * speed * 1.25) * (height * 0.05)

      let targetGx = autoGx
      let targetGy = autoGy

      if (mouseRef.current.active) {
        const mx = mouseRef.current.x
        const my = mouseRef.current.y
        if (mx >= 0 && mx <= width && my >= 0 && my <= height) {
          targetGx = autoGx * 0.35 + mx * 0.65
          targetGy = autoGy * 0.35 + my * 0.65
        }
      }

      gx += (targetGx - gx) * 0.045
      gy += (targetGy - gy) * 0.045

      // ----------------------------------------------------
      // PASS 1: Ambient Background Electric Indigo / Cyber Blue Glow
      // ----------------------------------------------------
      const ambientGlow = ctx.createRadialGradient(gx, gy, 0, gx, gy, glowRadius * 1.3)
      if (dark) {
        ambientGlow.addColorStop(0, 'rgba(99, 102, 241, 0.22)')
        ambientGlow.addColorStop(0.4, 'rgba(14, 165, 233, 0.08)')
        ambientGlow.addColorStop(0.75, 'rgba(14, 165, 233, 0.02)')
        ambientGlow.addColorStop(1, 'rgba(8, 12, 24, 0)')
      } else {
        ambientGlow.addColorStop(0, 'rgba(99, 102, 241, 0.14)')
        ambientGlow.addColorStop(0.4, 'rgba(14, 165, 233, 0.05)')
        ambientGlow.addColorStop(0.75, 'rgba(14, 165, 233, 0.01)')
        ambientGlow.addColorStop(1, 'rgba(250, 250, 252, 0)')
      }

      ctx.save()
      ctx.fillStyle = ambientGlow
      ctx.fillRect(0, 0, width, height)
      ctx.restore()

      // ----------------------------------------------------
      // PASS 2: Grid of Rounded Square Boxes
      // ----------------------------------------------------
      const cols = Math.ceil(width / STEP) + 1
      const rows = Math.ceil(height / STEP) + 1

      const startX = (width - (cols * STEP - GAP)) / 2
      const startY = (height - (rows * STEP - GAP)) / 2

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = startX + c * STEP
          const by = startY + r * STEP

          const boxCenterX = bx + BOX_SIZE / 2
          const boxCenterY = by + BOX_SIZE / 2

          const dist = Math.hypot(boxCenterX - gx, boxCenterY - gy)

          let intensity = 0
          if (dist < glowRadius) {
            const norm = dist / glowRadius
            intensity = Math.pow(1 - norm, 2.2)
          }

          drawRoundRect(ctx, bx, by, BOX_SIZE, BOX_SIZE, CORNER_RADIUS)

          let strokeStyle: string
          let fillStyle: string
          let lineWidth = 1

          if (dark) {
            if (intensity > 0.001) {
              const rCol = Math.round(99 * intensity + 30 * (1 - intensity))
              const gCol = Math.round(102 * intensity + 41 * (1 - intensity))
              const bCol = Math.round(241 * intensity + 59 * (1 - intensity))
              const alpha = Math.min(0.06 + intensity * 0.85, 0.9)

              strokeStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${alpha})`
              fillStyle = `rgba(99, 102, 241, ${intensity * 0.15})`
              lineWidth = 1 + intensity * 0.5
            } else {
              strokeStyle = 'rgba(255, 255, 255, 0.04)'
              fillStyle = 'rgba(17, 25, 45, 0.35)'
            }
          } else {
            if (intensity > 0.001) {
              const rCol = Math.round(99 * intensity + 226 * (1 - intensity))
              const gCol = Math.round(102 * intensity + 232 * (1 - intensity))
              const bCol = Math.round(241 * intensity + 240 * (1 - intensity))
              const alpha = Math.min(0.08 + intensity * 0.82, 0.88)

              strokeStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${alpha})`
              fillStyle = `rgba(99, 102, 241, ${intensity * 0.12})`
              lineWidth = 1 + intensity * 0.5
            } else {
              strokeStyle = 'rgba(0, 0, 0, 0.04)'
              fillStyle = 'rgba(255, 255, 255, 0.45)'
            }
          }

          ctx.fillStyle = fillStyle
          ctx.fill()

          ctx.lineWidth = lineWidth
          ctx.strokeStyle = strokeStyle
          ctx.stroke()
        }
      }

      animationFrameId = requestAnimationFrame(render)
    }

    animationFrameId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(animationFrameId)
      resizeObserver.disconnect()
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? 'radial-gradient(75% 65% at 50% 50%, transparent 40%, rgba(8,12,24,0.85) 100%)'
            : 'radial-gradient(75% 65% at 50% 50%, transparent 40%, rgba(250,250,252,0.85) 100%)',
        }}
      />
    </div>
  )
}
