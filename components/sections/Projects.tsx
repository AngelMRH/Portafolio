'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'
import { siteConfig } from '@/config/site'

const viewport = { once: true, margin: '-80px' }

const complexityStyle: Record<string, string> = {
  Expert:   'text-orange-600 bg-orange-50   border-orange-200',
  Advanced: 'text-sky-600    bg-sky-50      border-sky-200',
  Complex:  'text-violet-600 bg-violet-50   border-violet-200',
}

export function Projects() {
  const [featured, ...rest] = siteConfig.projects

  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.65 }}
          className="flex items-end justify-between mb-14"
        >
          <div>
            <span className="section-label">02 / Projects</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-black tracking-tight text-slate-900">
              Selected Work
            </h2>
          </div>
          <span className="hidden md:block text-sm text-slate-400 tabular-nums">
            {siteConfig.projects.length} projects
          </span>
        </motion.div>

        {/* ── Featured project ── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.7 }}
          className="group mb-5 rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-amber-200 hover:shadow-xl hover:shadow-amber-50 transition-all duration-500"
        >
          <div className="flex">
            <div
              className="w-1.5 shrink-0 transition-all duration-500 group-hover:w-2"
              style={{ backgroundColor: featured.color }}
            />
            <div className="flex-1 p-8 md:p-12">
              <div className="flex flex-wrap items-start gap-6 mb-8">
                <span
                  className="font-black text-slate-100 leading-none tabular-nums shrink-0"
                  style={{ fontSize: 'clamp(3.5rem, 7vw, 6rem)', letterSpacing: '-0.06em' }}
                >
                  01
                </span>
                <div className="flex-1">
                  <div className="flex flex-wrap gap-2 mb-2">
                    <span className={`text-[11px] px-2.5 py-1 rounded-full border font-semibold ${complexityStyle[featured.complexity]}`}>
                      {featured.complexity}
                    </span>
                    <span className="text-[11px] px-2.5 py-1 rounded-full border border-amber-200 text-amber-700 bg-amber-50 font-semibold">
                      Featured
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-slate-900 leading-snug">
                    {featured.title}
                  </h3>
                </div>
              </div>
              <p className="text-slate-500 leading-relaxed mb-6 max-w-3xl text-sm md:text-base">
                {featured.longDescription}
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {featured.tags.map(tag => (
                  <span key={tag} className="text-xs px-2.5 py-1 bg-slate-100 text-slate-600 rounded-md font-mono">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-3">
                <a href={featured.github} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white text-sm font-medium rounded-md hover:bg-amber-600 transition-colors duration-200">
                  <Github className="w-4 h-4" /> Code
                </a>
                <a href={featured.demo} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-slate-200 text-slate-600 text-sm font-medium rounded-md hover:border-amber-300 hover:text-amber-700 transition-all duration-200">
                  Live Demo <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Grid of remaining projects ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {rest.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.55, delay: i * 0.07, ease: [0.25, 0.1, 0.25, 1] }}
              className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white hover:border-amber-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-100/40 transition-all duration-300"
            >
              <div className="h-1 w-full" style={{ backgroundColor: project.color }} />
              <div className="p-6">
                <div className="flex items-start justify-between mb-5">
                  <span
                    className="font-black text-slate-100 leading-none tabular-nums"
                    style={{ fontSize: '2.8rem', letterSpacing: '-0.06em' }}
                  >
                    {String(i + 2).padStart(2, '0')}
                  </span>
                  <div className="flex gap-1.5">
                    <a href={project.github} target="_blank" rel="noopener noreferrer"
                      className="p-1.5 rounded-md text-slate-300 hover:text-slate-700 transition-colors" aria-label="GitHub">
                      <Github className="w-3.5 h-3.5" />
                    </a>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer"
                      className="p-1.5 rounded-md text-slate-300 hover:text-amber-600 transition-colors" aria-label="Demo">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
                <span className={`inline-block text-[10px] px-2 py-0.5 rounded-full border font-semibold mb-2 ${complexityStyle[project.complexity]}`}>
                  {project.complexity}
                </span>
                <h3 className="font-bold text-slate-900 text-base mb-2 leading-snug">{project.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4 line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-500 rounded font-mono">{tag}</span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-400 rounded">+{project.tags.length - 3}</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
