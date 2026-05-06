'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Terminal as TerminalIcon, Zap } from 'lucide-react'
import { siteConfig } from '@/config/site'

const COMMANDS = siteConfig.terminal
type CommandKey = keyof typeof COMMANDS

const WELCOME = `angel-dev terminal v1.0.0
Type 'help' to see available commands. Tab-completion supported.
──────────────────────────────────────────`

type LineType = 'info' | 'command' | 'output' | 'error' | 'typing'

interface Line {
  id: number
  type: LineType
  text: string
}

function processCommand(raw: string): { output: string; isError: boolean } {
  const trimmed = raw.trim()
  const lower = trimmed.toLowerCase()

  if (lower === '') return { output: '', isError: false }
  if (lower === 'clear') return { output: '__CLEAR__', isError: false }

  const parts = lower.split(/\s+/)

  if (parts[0] === 'npx') {
    const pkg = parts[1] ?? ''
    if (pkg.includes('dev') || pkg.includes('angel') || pkg.includes('portfolio')) {
      const flag = parts[2] ?? '--skills'
      if (flag === '--skills') return { output: COMMANDS.skills, isError: false }
      if (flag === '--help') return { output: COMMANDS.help, isError: false }
      if (flag === '--contact') return { output: COMMANDS.contact, isError: false }
    }
    return {
      output: `[ERR] npx: package '${parts[1] ?? ''}' not found\n[TIP] Try: npx angel-dev --skills`,
      isError: true,
    }
  }

  if (lower in COMMANDS) {
    return { output: COMMANDS[lower as CommandKey], isError: false }
  }

  return {
    output: `[ERR] command not found: ${trimmed}\n[TIP] Type 'help' for available commands.`,
    isError: true,
  }
}

let lineIdCounter = 10

export function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { id: 1, type: 'info', text: WELCOME },
  ])
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState<string[]>([])
  const [histIdx, setHistIdx] = useState(-1)
  const [busy, setBusy] = useState(false)
  const inputRef    = useRef<HTMLInputElement>(null)
  const bottomRef   = useRef<HTMLDivElement>(null)
  const scrollRef   = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [lines])

  const updateLine = useCallback((id: number, text: string, type?: LineType) => {
    setLines((prev) =>
      prev.map((l) => (l.id === id ? { ...l, text, ...(type ? { type } : {}) } : l)),
    )
  }, [])

  const addLine = useCallback((type: LineType, text: string): number => {
    const id = lineIdCounter++
    setLines((prev) => [...prev, { id, type, text }])
    return id
  }, [])

  const typeText = useCallback(
    (text: string, isError: boolean, cb: () => void) => {
      setBusy(true)
      const lineId = lineIdCounter++
      setLines((prev) => [...prev, { id: lineId, type: 'typing', text: '' }])

      let i = 0
      const speed = text.length > 200 ? 2 : 6
      const tick = setInterval(() => {
        i++
        if (i <= text.length) {
          updateLine(lineId, text.slice(0, i))
        } else {
          clearInterval(tick)
          updateLine(lineId, text, isError ? 'error' : 'output')
          setBusy(false)
          cb()
        }
      }, speed)
    },
    [updateLine],
  )

  const run = useCallback(
    (cmd: string) => {
      if (busy) return
      const { output, isError } = processCommand(cmd)
      if (cmd.trim()) {
        setCmdHistory((prev) => [cmd, ...prev].slice(0, 60))
        setHistIdx(-1)
      }
      if (output === '__CLEAR__') {
        setLines([{ id: lineIdCounter++, type: 'info', text: WELCOME }])
        return
      }
      addLine('command', cmd)
      if (!output) return
      typeText(output, isError, () => {})
    },
    [busy, addLine, typeText],
  )

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const cmd = input
      setInput('')
      run(cmd)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const next = Math.min(histIdx + 1, cmdHistory.length - 1)
      setHistIdx(next)
      setInput(cmdHistory[next] ?? '')
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = Math.max(histIdx - 1, -1)
      setHistIdx(next)
      setInput(next === -1 ? '' : (cmdHistory[next] ?? ''))
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const match = Object.keys(COMMANDS).find((c) => c.startsWith(input.toLowerCase()))
      if (match) setInput(match)
    }
  }

  const quickCmds = ['help', 'whoami', 'skills', 'experience', 'projects', 'contact']

  return (
    <section id="terminal" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <span className="section-label mb-3">Interactive</span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900">Shell</h2>
          <p className="text-slate-400 text-sm leading-relaxed max-w-lg mt-3">
            Explore my profile as a developer.{' '}
            <code className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
              npx angel-dev --skills
            </code>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto"
        >
          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xl">
            {/* Titlebar */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-100 border-b border-slate-200">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
                <TerminalIcon className="w-3 h-3" />
                angel@portfolio: ~
              </div>
              <div style={{ width: 56 }} />
            </div>

            {/* Terminal body */}
            <div
              ref={scrollRef}
              className="font-mono text-xs md:text-sm min-h-[360px] max-h-[460px] overflow-y-auto p-5 space-y-1"
              style={{ background: '#0F172A', cursor: 'text' }}
              onClick={() => inputRef.current?.focus()}
            >
              {lines.map((line) => {
                if (line.type === 'info') {
                  return (
                    <div
                      key={line.id}
                      className="text-[11px] mb-3 whitespace-pre-line"
                      style={{ color: '#475569' }}
                    >
                      {line.text}
                    </div>
                  )
                }
                if (line.type === 'command') {
                  return (
                    <div key={line.id} className="flex items-start gap-2 mb-0.5">
                      <span className="shrink-0 text-[11px]" style={{ color: '#64748B' }}>
                        angel@portfolio:~$
                      </span>
                      <span style={{ color: '#E2E8F0' }}>{line.text}</span>
                    </div>
                  )
                }
                if (line.type === 'output' || line.type === 'typing') {
                  return (
                    <div
                      key={line.id}
                      className="pl-2 mb-2 whitespace-pre-wrap text-[11px] md:text-sm"
                      style={{ color: '#94A3B8' }}
                    >
                      {line.text}
                      {line.type === 'typing' && (
                        <span className="type-cursor ml-1 w-[6px] h-[1em]" />
                      )}
                    </div>
                  )
                }
                if (line.type === 'error') {
                  return (
                    <div
                      key={line.id}
                      className="pl-2 mb-2 whitespace-pre-wrap text-[11px]"
                      style={{ color: '#F87171' }}
                    >
                      {line.text}
                    </div>
                  )
                }
                return null
              })}

              <div className="flex items-center gap-2">
                <span className="shrink-0 text-[11px]" style={{ color: '#64748B' }}>
                  angel@portfolio:~$
                </span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={busy}
                  className="flex-1 bg-transparent outline-none disabled:opacity-40 min-w-0 text-[11px] md:text-sm"
                  style={{ color: '#E2E8F0', caretColor: '#94A3B8' }}
                  spellCheck={false}
                  autoComplete="off"
                />
                {!busy && <span className="type-cursor w-[6px] h-[1em]" />}
              </div>
              <div ref={bottomRef} />
            </div>

            {/* Quick commands bar */}
            <div className="px-5 py-3 flex flex-wrap gap-2 items-center bg-slate-50 border-t border-slate-200">
              <div className="flex items-center gap-1.5 mr-2">
                <Zap className="w-3 h-3 text-slate-400" />
                <span className="text-[10px] font-mono text-slate-400">quick</span>
              </div>
              {quickCmds.map((cmd) => (
                <button
                  key={cmd}
                  onClick={() => {
                    setInput(cmd)
                    inputRef.current?.focus()
                  }}
                  className="px-2.5 py-1 text-[10px] font-mono rounded-md bg-white border border-slate-200 text-slate-500 hover:border-slate-400 hover:text-slate-900 transition-all"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
