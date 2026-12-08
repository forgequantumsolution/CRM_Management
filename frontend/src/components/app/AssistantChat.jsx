import { useEffect, useRef, useState } from 'react'
import { ArrowUp, BarChart3, CalendarCheck, Receipt, Route, Sparkles } from 'lucide-react'
import { cn } from '../../lib/cn'
import { answer } from '../../lib/assistant'

// Each suggestion has an icon so the empty state reads as a set of quick actions.
const SUGGESTIONS = [
  { text: 'Show all income', icon: BarChart3 },
  { text: 'Today’s visits', icon: CalendarCheck },
  { text: 'Pending expenses', icon: Receipt },
  { text: 'Details of all pages', icon: Route },
]

const now = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
const GREETING = 'Hi! I’m your 24x7 AI assistant. Ask me about income, visits, expenses, team, clients, tickets, or any page.'

function BotAvatar({ compact }) {
  return (
    <span className={cn(
      'grid shrink-0 place-items-center rounded-full bg-gradient-to-br from-ink-800 to-ink-900 text-gold-400 ring-1 ring-gold-400/25',
      compact ? 'size-7' : 'size-8',
    )}>
      <Sparkles className="size-3.5" />
    </span>
  )
}

/**
 * The assistant conversation. Used on the full /app/assistant page and inside the
 * floating panel (compact).
 */
export default function AssistantChat({ compact = false }) {
  const [messages, setMessages] = useState([{ from: 'bot', text: GREETING, time: now() }])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef(null)
  const pristine = messages.length === 1

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, typing])

  const send = (text) => {
    const q = text.trim()
    if (!q || typing) return
    setMessages((m) => [...m, { from: 'user', text: q, time: now() }])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      setMessages((m) => [...m, { from: 'bot', text: answer(q), time: now() }])
      setTyping(false)
    }, 900)
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className={cn('scrollbar-none flex-1 overflow-y-auto', compact ? 'px-4 py-5' : 'px-6 py-6')}>
        {pristine && (
          <div className="mb-5">
            <div className="rounded-2xl bg-gradient-to-br from-gold-50 to-white p-4 ring-1 ring-gold-200/70">
              <p className="text-sm font-semibold text-ink-900">Ask about your business</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-500">Income, visits, expenses, team, clients and every page, in plain language.</p>
            </div>
            <div className={cn('mt-3 grid gap-2', compact ? 'grid-cols-1' : 'grid-cols-2')}>
              {SUGGESTIONS.map(({ text, icon: Icon }) => (
                <button key={text} type="button" onClick={() => send(text)}
                  className="group flex items-start gap-2.5 rounded-xl border border-black/5 bg-white p-3 text-left text-xs font-medium leading-snug text-neutral-700 shadow-sm transition hover:-translate-y-px hover:border-gold-300 hover:shadow-md">
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-gold-50 text-gold-700 transition group-hover:bg-gold-100">
                    <Icon className="size-3.5" />
                  </span>
                  <span className="pt-1">{text}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={cn('flex items-end gap-2.5', m.from === 'user' && 'flex-row-reverse')}>
              {m.from === 'bot' && <BotAvatar compact={compact} />}
              <div className={cn('flex max-w-[82%] flex-col gap-1', m.from === 'user' && 'items-end')}>
                <p className={cn(
                  'whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed',
                  m.from === 'user'
                    ? 'rounded-br-md bg-ink-900 text-white shadow-md shadow-ink-900/10'
                    : 'rounded-bl-md border border-black/5 bg-white text-neutral-700 shadow-sm',
                )}>{m.text}</p>
                <span className="px-1 text-[10px] text-neutral-400">{m.time}</span>
              </div>
            </div>
          ))}

          {typing && (
            <div className="flex items-end gap-2.5">
              <BotAvatar compact={compact} />
              <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-black/5 bg-white px-4 py-3 shadow-sm">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="size-1.5 animate-bounce rounded-full bg-gold-500" style={{ animationDelay: `${d * 150}ms` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>
      </div>

      <div className={cn('border-t border-black/5 bg-white', compact ? 'p-3' : 'p-4')}>
        <form onSubmit={(e) => { e.preventDefault(); send(input) }}
          className="flex items-center gap-2 rounded-full border border-black/10 bg-neutral-50 py-1.5 pl-4 pr-1.5 transition focus-within:border-gold-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-gold-400/15">
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask anything about your team…" aria-label="Message the assistant"
            className="min-w-0 flex-1 bg-transparent text-[13px] text-neutral-800 outline-none placeholder:text-neutral-400" />
          <button type="submit" disabled={!input.trim() || typing} aria-label="Send"
            className="grid size-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold-400 to-gold-600 text-ink-900 shadow-sm transition hover:brightness-105 disabled:cursor-not-allowed disabled:from-neutral-200 disabled:to-neutral-200 disabled:text-neutral-400 disabled:shadow-none">
            <ArrowUp className="size-4" strokeWidth={2.5} />
          </button>
        </form>
      </div>
    </div>
  )
}
