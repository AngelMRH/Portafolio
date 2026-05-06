'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, ArrowRight, Download, MapPin } from 'lucide-react'
import { siteConfig } from '@/config/site'

/* ── animaciones ── */
const revealUp = {
  hidden: { y: '105%', opacity: 0 },
  show:   { y: 0, opacity: 1, transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] } },
}
const fadeIn = {
  hidden: { opacity: 0, y: 16 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
}
const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

const stats = [
  { value: `${siteConfig.yearsOfExperience}+`, label: 'Yrs. exp.' },
  { value: '6',  label: 'Projects'     },
  { value: '6',  label: 'Certs'        },
  { value: '10', label: 'Technologies' },
]

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden"
    >
      {/* ── top bar ── */}
      <div className="flex items-center justify-between px-6 md:px-14 pt-28 max-w-[1600px] mx-auto w-full">
        <motion.span
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="section-label"
        >
          01 / Portfolio
        </motion.span>

        <motion.span
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
          </span>
          Available for Work
        </motion.span>
      </div>

      {/* ── nombre gigante ── */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="flex-1 flex flex-col justify-center px-6 md:px-14 max-w-[1600px] mx-auto w-full"
      >
        {/* ANGEL — sólido, tracking apretado */}
        <div className="overflow-hidden">
          <motion.div variants={revealUp}>
            <h1
              className="font-black text-slate-900 leading-[0.82]"
              style={{
                fontSize:      'clamp(4.5rem, 22vw, 22rem)',
                letterSpacing: '-0.045em',
              }}
            >
              Angel
            </h1>
          </motion.div>
        </div>

        {/* RUIZ — outline, tracking ancho → visualmente mismo ancho que ANGEL */}
        <div className="overflow-hidden">
          <motion.div variants={revealUp}>
            <h1
              className="font-black leading-[0.82] flex items-baseline"
              style={{
                fontSize:      'clamp(4.5rem, 22vw, 22rem)',
                letterSpacing:  '0.055em',
                WebkitTextStroke: '2.5px #0F172A',
                color:          'transparent',
              }}
            >
              Ruiz
              {/* punto ámbar fuera del outline */}
              <span
                className="font-black"
                style={{
                  WebkitTextStroke: '0',
                  color:            '#D97706',
                  fontSize:         '0.45em',
                  lineHeight:       '1',
                  marginLeft:       '0.12em',
                  marginBottom:     '0.08em',
                }}
              >
                ●
              </span>
            </h1>
          </motion.div>
        </div>

        {/* ── separador + info ── */}
        <motion.div
          variants={fadeIn}
          className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-8 items-start"
        >
          {/* rol + descripción + ubicación */}
          <div className="space-y-3">
            <p className="text-lg md:text-xl font-semibold text-slate-700 leading-snug">
              {siteConfig.title}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-1.5 pt-1">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-xs text-slate-400">{siteConfig.location}</span>
            </div>
          </div>

          {/* stats */}
          <div className="flex flex-wrap gap-8 md:justify-end items-end">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 + i * 0.09 }}
                className="text-right"
              >
                <div
                  className="font-black text-slate-900 tabular-nums leading-none"
                  style={{ fontSize: 'clamp(2rem, 4vw, 3.4rem)', letterSpacing: '-0.05em' }}
                >
                  {s.value}
                </div>
                <div className="text-[11px] uppercase tracking-widest text-slate-400 mt-1.5 font-medium">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* ── bottom strip — CTAs + sociales ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 1.0 }}
        className="px-6 md:px-14 pb-12 pt-6 max-w-[1600px] mx-auto w-full flex flex-wrap items-center justify-between gap-4"
      >
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white rounded-md bg-slate-900 hover:bg-amber-600 transition-all duration-300"
          >
            Ver proyectos
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
          <a
            href="/cv.pdf"
            download
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-slate-600 border border-slate-200 rounded-md hover:border-amber-400 hover:text-amber-700 transition-all duration-300"
          >
            Descargar CV <Download className="w-4 h-4" />
          </a>
        </div>

        <div className="flex items-center gap-2">
          {[
            { href: siteConfig.github,   icon: Github,   label: 'GitHub'   },
            { href: siteConfig.linkedin, icon: Linkedin, label: 'LinkedIn' },
            { href: siteConfig.twitter,  icon: Twitter,  label: 'Twitter'  },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="p-2.5 rounded-md text-slate-400 border border-slate-200 hover:text-amber-600 hover:border-amber-300 transition-all duration-200"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
