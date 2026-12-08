import { Statistic } from 'antd'
import Card from './Card'

/** KPI tile built on antd Statistic. `delta` like "+12%" or "-3%" colours itself. */
export default function StatCard({ label, value, delta, deltaLabel = 'vs last week', icon: Icon, loading }) {
  const up = delta && !String(delta).trim().startsWith('-')
  return (
    <Card>
      <div className="flex items-start justify-between gap-3">
        <Statistic title={label} value={value} loading={loading} styles={{ content: { fontSize: 22, fontWeight: 700, lineHeight: 1.25 } }} />
        {Icon && <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-ink-900 text-gold-400"><Icon className="size-[18px]" /></span>}
      </div>
      {delta && (
        <p className={`mt-1 text-xs font-medium ${up ? 'text-emerald-600' : 'text-red-600'}`}>{delta} <span className="font-normal text-neutral-400">{deltaLabel}</span></p>
      )}
    </Card>
  )
}

/** Responsive grid of StatCards from an array of stat configs. */
export function StatGrid({ stats = [] }) {
  return <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{stats.map((s) => <StatCard key={s.label} {...s} />)}</div>
}
