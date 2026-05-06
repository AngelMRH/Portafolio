import { Navbar } from '@/components/Navbar'
import { ScrollProgress } from '@/components/ScrollProgress'
import { Hero } from '@/components/sections/Hero'
import { Projects } from '@/components/sections/Projects'
import { Skills } from '@/components/sections/Skills'
import { Experience } from '@/components/sections/Experience'
import { Terminal } from '@/components/sections/Terminal'
import { Contact } from '@/components/sections/Contact'
import dynamic from 'next/dynamic'

const AuroraEffect = dynamic(
  () => import('@/components/AuroraEffect').then((m) => m.AuroraEffect),
  { ssr: false },
)

const ClickEffect = dynamic(
  () => import('@/components/ClickEffect').then((m) => m.ClickEffect),
  { ssr: false },
)

export default function Home() {
  return (
    <>
      <AuroraEffect />
      <ClickEffect />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Terminal />
        <Contact />
      </main>

      <footer className="border-t border-slate-200 py-10 text-center bg-white">
        <p className="text-sm text-slate-400">
          Angel Ruiz &mdash; Built with Next.js &amp; ☕
          <span className="ml-2 text-slate-300">· {new Date().getFullYear()}</span>
        </p>
      </footer>
    </>
  )
}
