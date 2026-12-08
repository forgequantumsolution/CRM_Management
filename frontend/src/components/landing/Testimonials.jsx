import { Quote, Star } from 'lucide-react'
import { Avatar, SectionHeading } from '../ui'
import { TESTIMONIALS } from '../../data/landing'
import Section from './Section'

export default function Testimonials() {
  return (
    <Section id="testimonials">
      <SectionHeading eyebrow="Testimonials" title="Teams that switched, and stayed" />
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <figure key={t.name} className="flex flex-col rounded-3xl border border-black/5 bg-white p-8 shadow-[0_15px_38px_-20px_rgba(0,0,0,0.15)]">
            <Quote className="size-8 text-gold-400" />
            <div className="mt-4 flex gap-0.5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-4 fill-gold-500 text-gold-500" />)}</div>
            <blockquote className="mt-4 flex-1 leading-relaxed text-neutral-700">“{t.quote}”</blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-black/5 pt-6">
              <Avatar name={t.name} />
              <div><p className="font-semibold">{t.name}</p><p className="text-xs text-neutral-500">{t.role}</p></div>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
