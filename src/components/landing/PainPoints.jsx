import { useState } from 'react'
import { CircleX } from 'lucide-react'
import { SectionHeading, Tabs } from '../ui'
import { PAIN_POINTS, IMPACT } from '../../data/landing'
import Section from './Section'

export default function PainPoints() {
  const [who, setWho] = useState('managers')
  return (
    <Section className="bg-neutral-50">
      <SectionHeading eyebrow="The problem" title="Managing a field team shouldn’t feel like guesswork" description="Spreadsheets, phone calls and WhatsApp updates don’t scale. Here’s what teams tell us before switching." />
      <div className="mt-10 flex justify-center">
        <Tabs value={who} onChange={setWho} tabs={[{ value: 'managers', label: 'For Sales Managers' }, { value: 'agents', label: 'For Field Agents' }]} />
      </div>
      <div key={who} className="mt-10 grid animate-fade-up gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PAIN_POINTS[who].map((p) => (
          <div key={p} className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
            <CircleX className="size-5 shrink-0 text-gold-600" /><span className="font-medium">{p}</span>
          </div>
        ))}
      </div>
      <div className="mt-16 grid gap-6 rounded-3xl bg-ink-900 p-10 sm:grid-cols-3">
        {IMPACT.map((s) => (
          <div key={s.label} className="text-center">
            <p className="gold-text text-5xl font-bold">{s.value}</p>
            <p className="mt-2 text-sm text-neutral-400">{s.label}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
