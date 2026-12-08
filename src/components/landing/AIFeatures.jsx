import { Bot, ScanLine, Sparkles } from 'lucide-react'
import { SectionHeading } from '../ui'
import { AI_FEATURES } from '../../data/landing'
import Section from './Section'

const ICONS = [Sparkles, Bot, ScanLine]

export default function AIFeatures() {
  return (
    <Section dark className="relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[50rem] -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl" />
      <SectionHeading dark eyebrow="AI suite" title="Let AI handle the busywork" description="Built-in AI that saves your managers and agents hours every week." />
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {AI_FEATURES.map((f, i) => {
          const Icon = ICONS[i]
          return (
            <div key={f.title} className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-gold-500/40 hover:bg-white/[0.06]">
              <span className="grid size-12 place-items-center rounded-2xl gold-gradient text-ink-900"><Icon className="size-6" /></span>
              <h3 className="mt-6 text-lg font-semibold">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">{f.text}</p>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
