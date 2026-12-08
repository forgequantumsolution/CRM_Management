import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '../ui'
import { HERO } from '../../data/landing'
import DashboardMockup from './DashboardMockup'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-900 pb-24 pt-36 lg:pt-44">
      <div className="absolute inset-0 [background:radial-gradient(60%_50%_at_70%_20%,rgba(212,175,55,0.18),transparent)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
            <span className="size-1.5 rounded-full bg-gold-400" />{HERO.eyebrow}
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {HERO.title[0]}<br /><span className="gold-text font-display italic">{HERO.title[1]}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-400">{HERO.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button as="a" href="#contact" size="lg" rightIcon={ArrowRight}>Book a Demo</Button>
            <Button as={Link} to="/login" size="lg" variant="outlineLight">Try the Live Demo</Button>
          </div>
          <dl className="mt-12 flex flex-wrap gap-10 border-t border-white/10 pt-8">
            {HERO.stats.map((s) => (
              <div key={s.label}><dt className="text-3xl font-bold text-white">{s.value}</dt><dd className="mt-1 text-sm text-neutral-400">{s.label}</dd></div>
            ))}
          </dl>
        </div>
        <div className="animate-fade-up [animation-delay:200ms]"><DashboardMockup /></div>
      </div>
    </section>
  )
}
