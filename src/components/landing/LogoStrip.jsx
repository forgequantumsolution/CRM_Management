import { CLIENTS } from '../../data/landing'

export default function LogoStrip() {
  return (
    <section className="border-b border-black/5 bg-white py-10">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">Trusted by growing field teams</p>
      <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <div className="flex w-max animate-marquee gap-16">
          {[...CLIENTS, ...CLIENTS].map((c, i) => (
            <span key={i} className="whitespace-nowrap font-display text-2xl font-semibold text-neutral-300">{c}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
