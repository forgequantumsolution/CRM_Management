import { MapPin, TrendingUp, Users } from 'lucide-react'

// Decorative product preview for the hero. Pure markup, no data dependencies.
export default function DashboardMockup() {
  const bars = [40, 65, 50, 80, 95, 60, 30]
  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-[2rem] bg-gold-500/20 blur-3xl" />
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink-800 p-5 shadow-2xl">
        <div className="mb-4 flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-red-400/70" /><span className="size-2.5 rounded-full bg-gold-400/70" /><span className="size-2.5 rounded-full bg-emerald-400/70" />
          <span className="ml-3 h-5 flex-1 rounded-md bg-white/5" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[{ i: Users, v: '38/46', l: 'On field' }, { i: MapPin, v: '169', l: 'Visits' }, { i: TrendingUp, v: '₹58L', l: 'Revenue' }].map(({ i: I, v, l }) => (
            <div key={l} className="rounded-xl bg-white/5 p-3">
              <I className="size-4 text-gold-400" />
              <p className="mt-2 text-lg font-bold text-white">{v}</p>
              <p className="text-[11px] text-neutral-400">{l}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-5 gap-3">
          <div className="col-span-3 rounded-xl bg-white/5 p-3">
            <p className="text-[11px] text-neutral-400">Weekly visits</p>
            <div className="mt-3 flex h-28 items-end gap-2">
              {bars.map((h, i) => <div key={i} className="flex-1 rounded-t-md gold-gradient" style={{ height: `${h}%`, opacity: 0.5 + h / 200 }} />)}
            </div>
          </div>
          <div className="relative col-span-2 overflow-hidden rounded-xl bg-white/5 p-3">
            <p className="text-[11px] text-neutral-400">Live map</p>
            <div className="absolute inset-0 top-8 opacity-30 [background-image:linear-gradient(rgba(212,175,55,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.3)_1px,transparent_1px)] [background-size:16px_16px]" />
            {[[30, 25], [55, 60], [70, 30], [40, 75]].map(([t, l], i) => (
              <span key={i} className="absolute size-2.5 rounded-full bg-gold-400 ring-4 ring-gold-400/25" style={{ top: `${t}%`, left: `${l}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
