'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { siteConfig } from '@/config/site'

const navLinks = [
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#terminal', label: 'Terminal' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'py-3 bg-white/95 backdrop-blur-md border-b border-slate-200/80'
            : 'py-5',
        )}
      >
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
          <button
            onClick={() => scrollTo('#hero')}
            className="text-sm font-bold tracking-tight text-slate-900 hover:text-slate-500 transition-colors font-display"
          >
            {siteConfig.name}
          </button>

          <div className="hidden md:flex items-center">
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * i, duration: 0.3 }}
                onClick={() => scrollTo(link.href)}
                className="px-4 py-2 text-sm text-slate-500 hover:text-slate-900 transition-colors relative group"
              >
                {link.label}
                <span className="absolute bottom-1 left-4 right-4 h-px bg-slate-900 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
              </motion.button>
            ))}
          </div>

          <div className="hidden md:flex">
            <button
              onClick={() => scrollTo('#contact')}
              className="px-5 py-2 text-sm font-medium text-white bg-slate-900 hover:bg-slate-700 rounded-lg transition-colors"
            >
              Let's talk
            </button>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-slate-900 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="fixed top-[68px] left-4 right-4 z-40 rounded-2xl bg-white border border-slate-200 shadow-xl p-4 md:hidden"
          >
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="block w-full text-left py-3 px-2 text-sm text-slate-600 hover:text-slate-900 transition-colors border-b border-slate-100 last:border-0"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo('#contact')}
              className="mt-3 w-full py-2.5 text-sm font-medium text-white bg-slate-900 hover:bg-slate-700 rounded-lg transition-colors"
            >
              Let's talk
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
