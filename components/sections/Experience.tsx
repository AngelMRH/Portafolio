'use client'

import { motion } from 'framer-motion'
import { siteConfig } from '@/config/site'

const viewport = { once: true, margin: '-80px' }

export function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.65 }}
          className="mb-16"
        >
          <span className="section-label">04 / Experience</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            Career Path
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] md:left-[23px] top-0 bottom-0 w-px bg-slate-200" />

          <div className="space-y-0">
            {siteConfig.experience.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewport}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative grid grid-cols-[40px_1fr] md:grid-cols-[48px_1fr] gap-6 md:gap-10 pb-14 last:pb-0"
              >
                {/* Circle node */}
                <div className="relative z-10 flex flex-col items-center pt-1">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-[11px] font-black text-white shrink-0 shadow-sm"
                    style={{ backgroundColor: exp.color }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </div>
                </div>

                {/* Content */}
                <div className="pb-4">
                  {/* Company watermark */}
                  <div
                    className="absolute -top-3 right-0 font-black text-slate-100 leading-none select-none pointer-events-none hidden lg:block"
                    style={{ fontSize: 'clamp(3rem, 5vw, 5.5rem)', letterSpacing: '-0.05em' }}
                  >
                    {exp.company}
                  </div>

                  {/* Header */}
                  <div className="relative flex flex-wrap items-start gap-3 mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">{exp.role}</h3>
                      <p className="font-semibold" style={{ color: exp.color }}>{exp.company}</p>
                    </div>
                    <span className="ml-auto text-xs text-slate-400 font-mono bg-slate-100 px-3 py-1.5 rounded-full whitespace-nowrap shrink-0">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-sm text-slate-500 leading-relaxed mb-4">{exp.description}</p>

                  {/* Achievements */}
                  <ul className="space-y-2 mb-5">
                    {exp.achievements.map((a, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <span className="mt-[7px] w-1 h-1 rounded-full bg-amber-400 shrink-0" />
                        {a}
                      </li>
                    ))}
                  </ul>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map(tech => (
                      <span key={tech} className="text-[10px] px-2.5 py-1 bg-slate-100 text-slate-500 rounded-md font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
