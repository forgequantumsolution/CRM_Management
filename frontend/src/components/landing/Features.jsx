import { SectionHeading } from '../ui'
import { MODULES } from '../../data/modules'
import { BRAND } from '../../data/brand'
import Section from './Section'

// Driven by MODULES: add a module there and it appears here, in the sidebar and in routing.
export default function Features() {
  return (
    <Section id="features">
      <SectionHeading eyebrow="Features" title={BRAND.tagline} description={`${MODULES.length} modules that work together, so you never juggle five different tools again.`} />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {MODULES.map((m) => (
          <div key={m.slug} className="group relative overflow-hidden rounded-3xl border border-black/5 bg-white p-6 shadow-[0_15px_38px_-20px_rgba(0,0,0,0.15)] transition duration-300 hover:-translate-y-1 hover:border-gold-400/50 hover:shadow-[0_20px_45px_-20px_rgba(212,175,55,0.45)]">
            {m.ai && <span className="absolute right-5 top-5 rounded-full bg-ink-900 px-2 py-0.5 text-[10px] font-bold text-gold-400">AI</span>}
            <span className="grid size-12 place-items-center rounded-2xl bg-ink-900 text-gold-400 transition group-hover:gold-gradient group-hover:text-ink-900"><m.icon className="size-6" /></span>
            <h3 className="mt-5 font-semibold leading-snug">{m.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">{m.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
