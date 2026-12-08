import { useEffect, useState } from 'react'
import { ChevronDown, Minus, Sparkles } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { cn } from '../../lib/cn'
import AssistantChat from './AssistantChat'

/**
 * Floating AI assistant anchored to the bottom-right of the screen. Lives outside the
 * sidebar so it is available from every page. Hidden for users without assistant access.
 */
export default function AssistantPanel() {
  const { can } = useAuth()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  if (!can('assistant', 'view')) return null

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* Chat panel */}
      <section
        aria-label="24x7 AI Assistant"
        aria-hidden={!open}
        className={cn(
          'pointer-events-auto flex h-[min(620px,calc(100vh-7rem))] w-[min(400px,calc(100vw-2.5rem))] origin-bottom-right flex-col overflow-hidden rounded-[28px] border border-black/5 bg-white shadow-[0_30px_80px_-20px_rgba(15,15,15,0.45)] transition duration-300 ease-out',
          open ? 'translate-y-0 scale-100 opacity-100' : 'pointer-events-none invisible translate-y-3 scale-95 opacity-0',
        )}
      >
        <header className="relative shrink-0 overflow-hidden bg-ink-900 px-5 pb-4 pt-5 text-white">
          {/* Ambient glow */}
          <span aria-hidden className="pointer-events-none absolute -right-12 -top-16 size-44 rounded-full bg-gold-500/25 blur-3xl" />
          <span aria-hidden className="pointer-events-none absolute -bottom-20 -left-10 size-40 rounded-full bg-gold-600/10 blur-3xl" />
          <div className="relative flex items-center gap-3">
            <span className="relative grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-600 text-ink-900 shadow-lg shadow-gold-900/30">
              <Sparkles className="size-5" />
              <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-ink-900 bg-emerald-400" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-semibold tracking-tight">24x7 AI Assistant</p>
              <p className="text-xs text-neutral-400">Online · ready to answer</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Minimise assistant"
              className="grid size-8 place-items-center rounded-full text-neutral-400 transition hover:bg-white/10 hover:text-white">
              <Minus className="size-4" />
            </button>
          </div>
        </header>
        <AssistantChat compact />
      </section>

      {/* Launcher */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? 'Hide AI assistant' : 'Open AI assistant'}
        className={cn(
          'pointer-events-auto group flex items-center gap-2.5 rounded-full py-2 pl-2 pr-4 text-sm font-semibold shadow-[0_16px_40px_-10px_rgba(15,15,15,0.55)] transition duration-200 hover:-translate-y-0.5',
          open ? 'bg-white text-ink-900 ring-1 ring-black/10' : 'bg-ink-900 text-white ring-1 ring-gold-400/30 hover:ring-gold-400/70',
        )}
      >
        <span className={cn(
          'grid size-9 place-items-center rounded-full transition',
          open ? 'bg-neutral-100 text-ink-900' : 'bg-gradient-to-br from-gold-300 to-gold-600 text-ink-900',
        )}>
          {open ? <ChevronDown className="size-4" /> : <Sparkles className="size-4" />}
        </span>
        {open ? 'Hide assistant' : 'Ask AI'}
      </button>
    </div>
  )
}
