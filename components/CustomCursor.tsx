'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const dotX = useMotionValue(-100)
  const dotY = useMotionValue(-100)

  const springX = useSpring(cursorX, { damping: 28, stiffness: 600, mass: 0.4 })
  const springY = useSpring(cursorY, { damping: 28, stiffness: 600, mass: 0.4 })

  useEffect(() => {
    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16)
      cursorY.set(e.clientY - 16)
      dotX.set(e.clientX - 3)
      dotY.set(e.clientY - 3)
      if (!isVisible) setIsVisible(true)
    }
    const addHover = () => setIsHovering(true)
    const removeHover = () => setIsHovering(false)

    window.addEventListener('mousemove', move)
    document.querySelectorAll('a, button, [role="button"]').forEach((el) => {
      el.addEventListener('mouseenter', addHover)
      el.addEventListener('mouseleave', removeHover)
    })

    const obs = new MutationObserver(() => {
      document.querySelectorAll('a, button, [role="button"]').forEach((el) => {
        el.addEventListener('mouseenter', addHover)
        el.addEventListener('mouseleave', removeHover)
      })
    })
    obs.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', move)
      obs.disconnect()
    }
  }, [cursorX, cursorY, dotX, dotY, isVisible])

  if (!isVisible) return null

  const ringColor = isHovering ? '#FB923C' : '#A78BFA'
  const glowColor = isHovering ? 'rgba(251,146,60,0.55)' : 'rgba(167,139,250,0.45)'

  return (
    <>
      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{ x: springX, y: springY }}
      >
        <motion.div
          style={{
            width: 32,
            height: 32,
            border: `1.5px solid ${ringColor}`,
            borderRadius: '50%',
            boxShadow: `0 0 10px ${glowColor}`,
          }}
          animate={{ scale: isHovering ? 1.5 : 1, opacity: isHovering ? 0.65 : 0.85 }}
          transition={{ duration: 0.14 }}
        />
      </motion.div>

      {/* Center dot */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{ x: dotX, y: dotY }}
      >
        <motion.div
          style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: ringColor,
            boxShadow: `0 0 8px ${glowColor}`,
          }}
          animate={{ scale: isHovering ? 0 : 1 }}
          transition={{ duration: 0.12 }}
        />
      </motion.div>
    </>
  )
}
