'use client'

import { useRef, useEffect } from 'react'

const CHARSET =
  'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン' +
  '0123456789ABCDEF<>{}[]()/*-+=_|\\@#!?%$'

export function MatrixRain() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    const ctx = cv.getContext('2d')!

    let W = (cv.width = window.innerWidth)
    let H = (cv.height = window.innerHeight)
    const FS = 14

    let cols = Math.ceil(W / FS)
    const drops: number[] = Array.from({ length: cols }, () => Math.random() * -(H / FS) * 0.6)
    const speeds: number[] = Array.from({ length: cols }, () => 0.18 + Math.random() * 0.52)
    const isBright: boolean[] = Array.from({ length: cols }, () => Math.random() > 0.72)

    const resize = () => {
      W = cv.width = window.innerWidth
      H = cv.height = window.innerHeight
      const nc = Math.ceil(W / FS)
      while (drops.length < nc) {
        drops.push(Math.random() * -(H / FS) * 0.6)
        speeds.push(0.18 + Math.random() * 0.52)
        isBright.push(Math.random() > 0.72)
      }
      cols = nc
    }
    window.addEventListener('resize', resize)

    let raf: number

    const draw = () => {
      ctx.fillStyle = 'rgba(4,11,4,0.055)'
      ctx.fillRect(0, 0, W, H)
      ctx.font = `${FS}px "JetBrains Mono","Courier New",monospace`
      ctx.textBaseline = 'top'

      for (let i = 0; i < cols; i++) {
        const ch = CHARSET[Math.floor(Math.random() * CHARSET.length)]
        const x = i * FS
        const y = drops[i] * FS

        if (isBright[i]) {
          ctx.fillStyle = 'rgba(215,255,215,0.88)'
          ctx.shadowColor = '#39ff14'
          ctx.shadowBlur = 14
        } else {
          ctx.fillStyle = 'rgba(0,180,48,0.70)'
          ctx.shadowColor = '#00b832'
          ctx.shadowBlur = 3
        }

        ctx.fillText(ch, x, y)
        ctx.shadowBlur = 0

        drops[i] += speeds[i]

        if (drops[i] * FS > H + FS && Math.random() > 0.974) {
          drops[i] = Math.random() * -(H / FS) * 0.35
          speeds[i] = 0.18 + Math.random() * 0.52
          isBright[i] = Math.random() > 0.72
        }
      }

      raf = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} className="fixed inset-0 -z-10" style={{ opacity: 0.19 }} />
}
