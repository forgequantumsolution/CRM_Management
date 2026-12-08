import { SectionHeading } from '../ui'
import { STEPS } from '../../data/landing'
import Section from './Section'

export default function HowItWorks() {
  return (
    <Section id="how" dark>
      <SectionHeading dark eyebrow="How it works" title="Live in days, not months" />
      <div className="relative mt-16 grid gap-10 md:grid-cols-3">
        <div className="absolute left-[16%] right-[16%] top-7 hidden h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent md:block" />
        {STEPS.map((s, i) => (
          <div key={s.title} className="relative text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full gold-gradient text-xl font-bold text-ink-900 gold-glow">{i + 1}</span>
            <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
            <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-neutral-400">{s.text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
