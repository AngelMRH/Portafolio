'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Send, Mail, MapPin, Github, Linkedin } from 'lucide-react'
import { toast } from 'sonner'
import { siteConfig } from '@/config/site'

const viewport = { once: true, margin: '-80px' }

const schema = z.object({
  name:    z.string().min(2,  'Mínimo 2 caracteres'),
  email:   z.string().email('Email inválido'),
  message: z.string().min(10, 'Mínimo 10 caracteres'),
})
type FormData = z.infer<typeof schema>

export function Contact() {
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(data),
      })
      if (res.ok) {
        toast.success('¡Mensaje enviado! Te respondo pronto.')
        reset()
      } else {
        toast.error('Algo salió mal. Intenta de nuevo.')
      }
    } catch {
      toast.error('Error de red. Intenta de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="section-padding" style={{ backgroundColor: 'rgba(248,248,246,0.5)' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.65 }}
          className="mb-14"
        >
          <span className="section-label">06 / Contact</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            Let's Work Together
          </h2>
        </motion.div>

        {/* Large email CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-16"
        >
          <a
            href={`mailto:${siteConfig.email}`}
            className="group inline-flex items-end gap-3 hover:text-amber-600 transition-colors duration-300"
          >
            <span
              className="font-black text-slate-900 group-hover:text-amber-600 transition-colors duration-300 leading-none tracking-tight break-all"
              style={{ fontSize: 'clamp(1.4rem, 3.5vw, 3rem)', letterSpacing: '-0.03em' }}
            >
              {siteConfig.email}
            </span>
            <Mail className="w-6 h-6 mb-1 text-amber-500 shrink-0" />
          </a>
          <div className="mt-2 h-px bg-slate-200 w-full max-w-2xl" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-14">

          {/* ── Left: info ── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-8"
          >
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              Disponible para proyectos freelance, posiciones full-time y consultoría.
              Construyamos algo increíble juntos.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-slate-500">
                <div className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center bg-white shrink-0">
                  <MapPin className="w-3.5 h-3.5 text-amber-500" />
                </div>
                <span className="text-sm">{siteConfig.location}</span>
              </div>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-slate-500 hover:text-slate-900 transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center bg-white group-hover:border-slate-400 transition-colors shrink-0">
                  <Github className="w-3.5 h-3.5" />
                </div>
                <span className="text-sm">GitHub</span>
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-slate-500 hover:text-slate-900 transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center bg-white group-hover:border-slate-400 transition-colors shrink-0">
                  <Linkedin className="w-3.5 h-3.5" />
                </div>
                <span className="text-sm">LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* ── Right: form ── */}
          <motion.form
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ duration: 0.7, delay: 0.1 }}
            onSubmit={handleSubmit(onSubmit)}
            className="lg:col-span-3 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <input
                  {...register('name')}
                  placeholder="Tu nombre"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all"
                />
                {errors.name && <p className="text-[11px] text-red-500 mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <input
                  {...register('email')}
                  type="email"
                  placeholder="tu@email.com"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all"
                />
                {errors.email && <p className="text-[11px] text-red-500 mt-1">{errors.email.message}</p>}
              </div>
            </div>
            <div>
              <textarea
                {...register('message')}
                rows={5}
                placeholder="Cuéntame sobre tu proyecto..."
                className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all resize-none"
              />
              {errors.message && <p className="text-[11px] text-red-500 mt-1">{errors.message.message}</p>}
            </div>
            <button
              type="submit"
              disabled={loading}
              className="group inline-flex items-center gap-2 px-8 py-3.5 bg-slate-900 text-white text-sm font-semibold rounded-lg hover:bg-amber-600 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Enviando...' : 'Enviar mensaje'}
              <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
