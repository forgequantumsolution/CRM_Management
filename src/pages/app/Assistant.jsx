import { useEffect, useRef, useState } from 'react'
import { Button, Input, Tag } from 'antd'
import { Bot, Send, Sparkles } from 'lucide-react'
import { Card, PageHeader } from '../../components/ui'
import { cn } from '../../lib/cn'

const SUGGESTIONS = ['Who had the most visits today?', 'Show pending expense claims', 'Summarise this week’s sales', 'Which beats were missed?']

// Canned replies until an AI backend is connected.
const reply = (q) => {
  const s = q.toLowerCase()
  if (s.includes('visit')) return 'Vikram Singh leads today with 9 visits, followed by Rahul Sharma (7) and Karan Mehta (6).'
  if (s.includes('expense')) return 'There are 2 pending claims worth ₹3,050: Rahul Sharma (₹1,840, Travel) and Karan Mehta (₹1,210, Travel).'
  if (s.includes('sales') || s.includes('revenue')) return 'This week: 300 orders, ₹14.2 L revenue (+13% WoW). Friday was the strongest day with 66 orders.'
  if (s.includes('beat')) return '9 outlets were missed this week, mostly on the Andheri Retail Beat (3) and Pune Distributor Beat (6).'
  return 'This is a demo assistant. Once connected to the backend, I’ll answer from your live team, sales and report data.'
}

export default function Assistant() {
  const [messages, setMessages] = useState([{ from: 'bot', text: 'Hi! I’m your 24x7 AI assistant. Ask me anything about your team, sales or reports.' }])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, typing])

  const send = (text) => {
    const q = text.trim()
    if (!q || typing) return
    setMessages((m) => [...m, { from: 'user', text: q }])
    setInput('')
    setTyping(true)
    setTimeout(() => { setMessages((m) => [...m, { from: 'bot', text: reply(q) }]); setTyping(false) }, 900)
  }

  return (
    <>
      <PageHeader title="24x7 AI Assistance" subtitle="Ask questions in plain language." />
      <Card padding={false} className="flex h-[calc(100vh-14rem)] min-h-[480px] flex-col">
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {messages.map((m, i) => (
            <div key={i} className={cn('flex gap-3', m.from === 'user' && 'flex-row-reverse')}>
              {m.from === 'bot' && <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink-900 text-gold-400"><Bot className="size-4" /></span>}
              <p className={cn('max-w-[75%] rounded-2xl px-4 py-2.5 text-sm', m.from === 'user' ? 'rounded-tr-sm gold-gradient text-ink-900' : 'rounded-tl-sm bg-neutral-100')}>{m.text}</p>
            </div>
          ))}
          {typing && <div className="flex gap-3"><span className="grid size-8 place-items-center rounded-full bg-ink-900 text-gold-400"><Bot className="size-4" /></span><p className="rounded-2xl bg-neutral-100 px-4 py-2.5 text-sm text-neutral-400">Thinking…</p></div>}
          <div ref={endRef} />
        </div>
        <div className="border-t border-black/5 p-4">
          <div className="mb-3 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <Tag.CheckableTag key={s} checked={false} onChange={() => send(s)} className="!flex !items-center !gap-1 !rounded-full !border !border-gold-300 !px-3 !py-1 !text-gold-800"><Sparkles className="size-3" />{s}</Tag.CheckableTag>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(input) }} className="flex gap-2">
            <Input size="large" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask anything…" className="!rounded-full" />
            <Button type="primary" htmlType="submit" size="large" shape="circle" disabled={!input.trim() || typing} loading={typing} aria-label="Send" icon={<Send className="size-4" />} />
          </form>
        </div>
      </Card>
    </>
  )
}
