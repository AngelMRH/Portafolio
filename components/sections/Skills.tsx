'use client'

import { motion } from 'framer-motion'
import {
  RadarChart, PolarGrid, PolarAngleAxis,
  Radar, ResponsiveContainer,
} from 'recharts'
import { siteConfig } from '@/config/site'

const viewport = { once: true, margin: '-80px' }

const CAT_COLOR: Record<string, string> = {
  backend:  '#D97706',
  database: '#0EA5E9',
  language: '#8B5CF6',
  frontend: '#10B981',
  devops:   '#EF4444',
}

export function Skills() {
  return (
    <section id="skills" className="section-padding" style={{ backgroundColor: 'rgba(248,248,246,0.6)' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.65 }}
          className="mb-16"
        >
          <span className="section-label">03 / Skills</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            Technical Stack
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* ── Radar chart ── */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[11px] uppercase tracking-widest text-slate-400 font-medium mb-6">
              Proficiency Map
            </p>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={siteConfig.skills.radar} margin={{ top: 8, right: 30, bottom: 8, left: 30 }}>
                  <PolarGrid stroke="#E2E8F0" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: '#94A3B8', fontSize: 11, fontFamily: 'var(--font-jakarta)' }}
                  />
                  <Radar
                    name="Level"
                    dataKey="A"
                    stroke="#D97706"
                    fill="#D97706"
                    fillOpacity={0.12}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Radar legend */}
            <div className="mt-6 grid grid-cols-3 gap-2">
              {siteConfig.skills.radar.map(r => (
                <div key={r.subject} className="flex items-center gap-2 p-2 rounded-lg bg-white border border-slate-100">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                  <span className="text-[11px] text-slate-500 font-medium">{r.subject}</span>
                  <span className="ml-auto text-[11px] font-black text-slate-700 tabular-nums">{r.A}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── Skills list ── */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p className="text-[11px] uppercase tracking-widest text-slate-400 font-medium mb-6">
              Skill Levels
            </p>
            <div className="space-y-4">
              {siteConfig.skills.technical.map((skill, i) => {
                const color = CAT_COLOR[skill.category] ?? '#94A3B8'
                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={viewport}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: color }} />
                    <span className="flex-1 text-sm text-slate-700 font-medium">{skill.name}</span>
                    <div className="w-28 h-[3px] bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={viewport}
                        transition={{ duration: 1.0, delay: 0.2 + i * 0.06, ease: [0.25, 0.1, 0.25, 1] }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: color }}
                      />
                    </div>
                    <span
                      className="text-sm font-black tabular-nums w-8 text-right"
                      style={{ color, letterSpacing: '-0.02em' }}
                    >
                      {skill.level}
                    </span>
                  </motion.div>
                )
              })}
            </div>

            {/* Category legend */}
            <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap gap-x-5 gap-y-2">
              {Object.entries(CAT_COLOR).map(([cat, color]) => (
                <div key={cat} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                  <span className="text-xs text-slate-400 capitalize">{cat}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
