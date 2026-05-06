'use client'

import { useEffect, useRef } from 'react'

interface P {
  x: number; y: number
  vx: number; vy: number
  size: number; rgb: string; alpha: number
}

const COUNT  = 72
const LINK   = 140   // max px to draw connection
const MR     = 180   // mouse repulsion radius
const RGBS   = [
  '139,92,246',   // violet
  '99,102,241',   // indigo
  '96,165,250',   // blue
  '34,211,238',   // cyan
  '167,139,250',  // soft violet
  '124,58,237',   // deep violet
]

export function InteractiveBackground() {
  const cvs  = useRef<HTMLCanvasElement>(null)
  const mPos = useRef({ x: -9999, y: -9999 })
  const pts  = useRef<P[]>([])
  const raf  = useRef(0)

  useEffect(() => {
    const canvas = cvs.current!
    const ctx    = canvas.getContext('2d')!

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const mkP = (): P => ({
      x:     Math.random() * canvas.width,
      y:     Math.random() * canvas.height,
      vx:    (Math.random() - 0.5) * 0.35,
      vy:    (Math.random() - 0.5) * 0.35,
      size:  Math.random() * 1.6 + 0.4,
      rgb:   RGBS[Math.floor(Math.random() * RGBS.length)],
      alpha: Math.random() * 0.45 + 0.08,
    })
    pts.current = Array.from({ length: COUNT }, mkP)

    const onMove = (e: MouseEvent) => { mPos.current = { x: e.clientX, y: e.clientY } }
    const onLeave = ()              => { mPos.current = { x: -9999, y: -9999 } }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseleave', onLeave)

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const list = pts.current
      const mx   = mPos.current.x
      const my   = mPos.current.y

      for (const p of list) {
        /* Mouse repulsion */
        const dx = p.x - mx
        const dy = p.y - my
        const d2 = dx * dx + dy * dy
        if (d2 < MR * MR && d2 > 0) {
          const d = Math.sqrt(d2)
          const f = ((MR - d) / MR) * 0.09
          p.vx += (dx / d) * f
          p.vy += (dy / d) * f
        }

        /* Damping + move */
        p.vx *= 0.97
        p.vy *= 0.97
        p.x  += p.vx
        p.y  += p.vy

        /* Wrap edges */
        if (p.x < -10)                    p.x = canvas.width  + 10
        if (p.x > canvas.width  + 10)     p.x = -10
        if (p.y < -10)                    p.y = canvas.height + 10
        if (p.y > canvas.height + 10)     p.y = -10

        /* Draw dot */
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.rgb},${p.alpha})`
        ctx.fill()
      }

      /* Draw connections */
      for (let i = 0; i < list.length; i++) {
        for (let j = i + 1; j < list.length; j++) {
          const ex = list[i].x - list[j].x
          const ey = list[i].y - list[j].y
          const ed = Math.sqrt(ex * ex + ey * ey)
          if (ed < LINK) {
            const a = (1 - ed / LINK) * 0.22
            ctx.beginPath()
            ctx.moveTo(list[i].x, list[i].y)
            ctx.lineTo(list[j].x, list[j].y)
            ctx.strokeStyle = `rgba(${list[i].rgb},${a})`
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        }
      }

      raf.current = requestAnimationFrame(tick)
    }
    tick()

    return () => {
      cancelAnimationFrame(raf.current)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={cvs}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  )
}
