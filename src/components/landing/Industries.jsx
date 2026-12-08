import { SectionHeading } from '../ui'
import { INDUSTRIES } from '../../data/landing'
import Section from './Section'

export default function Industries() {
  return (
    <Section id="industries" className="bg-neutral-50">
      <SectionHeading eyebrow="Industries" title="Built for teams that work on the move" />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {INDUSTRIES.map((ind, i) => (
          <div key={ind} className="flex items-center gap-4 rounded-2xl border border-black/5 bg-white p-6 transition hover:border-gold-400">
            <span className="font-display text-3xl text-gold-500">0{i + 1}</span>
            <span className="font-semibold">{ind}</span>
          </div>
        ))}
      </div>
    </Section>
  )
}
