'use client'

import { useEffect, useRef } from 'react'

/*
  Custom cursor premium:
  — Punto central exacto (reemplaza el cursor nativo)
  — Anillo que sigue con retraso elástico
  — Estela suave con opacidad y grosor degradados
  — Al hover sobre links/botones: el anillo se expande y rellena
  — Al mousedown: el anillo se contrae y aparece relleno interior
*/

const A     = '217,119,6'
const TRAIL = 26

export function ClickEffect() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf: number
    let mx = -400, my = -400          // posición exacta del mouse
    let rx = -400, ry = -400          // anillo (lerp)
    let visible   = false
    let isHover   = false             // sobre elemento interactivo
    let isDown    = false             // mousedown

    let ringR    = 20                 // radio actual del anillo
    let ringTarget = 20               // radio objetivo

    const trail: { x: number; y: number }[] = []

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()

    // Ocultar cursor nativo
    document.body.style.cursor = 'none'

    const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, label, [tabindex]'

    const frame = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      if (visible) {
        // Suavizar posición del anillo
        rx += (mx - rx) * 0.10
        ry += (my - ry) * 0.10

        // Radio objetivo según estado
        ringTarget = isDown ? 12 : isHover ? 38 : 20
        ringR += (ringTarget - ringR) * 0.20

        // ── Estela ──
        trail.unshift({ x: mx, y: my })
        if (trail.length > TRAIL) trail.pop()

        if (trail.length >= 2) {
          for (let i = 0; i < trail.length - 1; i++) {
            const ratio  = i / trail.length          // 0=cabeza, 1=cola
            const alpha  = (1 - ratio) * 0.52
            const width  = (1 - ratio) * 3.0

            const p0 = trail[i]
            const p1 = trail[i + 1]

            ctx.beginPath()
            ctx.moveTo(p0.x, p0.y)
            ctx.lineTo(p1.x, p1.y)
            ctx.strokeStyle = `rgba(${A},${alpha.toFixed(3)})`
            ctx.lineWidth   = width
            ctx.lineCap     = 'round'
            ctx.lineJoin    = 'round'
            ctx.stroke()
          }
        }

        // ── Relleno interior al hacer click ──
        if (isDown) {
          const gFill = ctx.createRadialGradient(rx, ry, 0, rx, ry, ringR)
          gFill.addColorStop(0,   `rgba(${A},0.18)`)
          gFill.addColorStop(0.6, `rgba(${A},0.07)`)
          gFill.addColorStop(1,   `rgba(${A},0)`)
          ctx.beginPath()
          ctx.arc(rx, ry, ringR, 0, Math.PI * 2)
          ctx.fillStyle = gFill
          ctx.fill()
        }

        // ── Anillo exterior ──
        const ringAlpha = isHover ? 0.45 : isDown ? 0.95 : 0.65
        const ringWidth = isHover ? 1.2  : isDown ? 2.0  : 1.5
        ctx.beginPath()
        ctx.arc(rx, ry, ringR, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(${A},${ringAlpha})`
        ctx.lineWidth   = ringWidth
        ctx.stroke()

        // ── Halo tenue alrededor del anillo en hover ──
        if (isHover) {
          const gHalo = ctx.createRadialGradient(rx, ry, ringR * 0.7, rx, ry, ringR * 1.5)
          gHalo.addColorStop(0, `rgba(${A},0.06)`)
          gHalo.addColorStop(1, `rgba(${A},0)`)
          ctx.beginPath()
          ctx.arc(rx, ry, ringR * 1.5, 0, Math.PI * 2)
          ctx.fillStyle = gHalo
          ctx.fill()
        }

        // ── Punto central ──
        const dotR     = isDown ? 2.0 : isHover ? 2.5 : 2.0
        const dotAlpha = isDown ? 1.0 : 0.92
        ctx.beginPath()
        ctx.arc(mx, my, dotR, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${A},${dotAlpha})`
        ctx.fill()

        // Destello blanco en el centro al presionar
        if (isDown) {
          ctx.beginPath()
          ctx.arc(mx, my, 1.0, 0, Math.PI * 2)
          ctx.fillStyle = 'rgba(255,255,255,0.85)'
          ctx.fill()
        }
      }

      raf = requestAnimationFrame(frame)
    }

    frame()

    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY; visible = true
      isHover = !!(e.target as Element)?.closest(INTERACTIVE)
    }
    const onOver  = (e: MouseEvent) => {
      isHover = !!(e.target as Element)?.closest(INTERACTIVE)
    }
    const onLeave = () => { visible = false; trail.length = 0 }
    const onDown  = () => { isDown = true }
    const onUp    = () => { isDown = false }

    const onTouch = (e: TouchEvent) => {
      const t = e.changedTouches[0]
      mx = t.clientX; my = t.clientY; visible = true
    }
    const onTouchEnd = () => { visible = false; trail.length = 0 }

    window.addEventListener('resize',     resize)
    window.addEventListener('mousemove',  onMove)
    window.addEventListener('mouseover',  onOver)
    window.addEventListener('mouseleave', onLeave)
    window.addEventListener('mousedown',  onDown)
    window.addEventListener('mouseup',    onUp)
    window.addEventListener('touchstart', onTouch,    { passive: true })
    window.addEventListener('touchend',   onTouchEnd, { passive: true })

    return () => {
      document.body.style.cursor = ''
      cancelAnimationFrame(raf)
      window.removeEventListener('resize',     resize)
      window.removeEventListener('mousemove',  onMove)
      window.removeEventListener('mouseover',  onOver)
      window.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('mousedown',  onDown)
      window.removeEventListener('mouseup',    onUp)
      window.removeEventListener('touchstart', onTouch)
      window.removeEventListener('touchend',   onTouchEnd)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 9999 }}
    />
  )
}
