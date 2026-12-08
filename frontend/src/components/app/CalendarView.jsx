import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '../ui'
import { cn } from '../../lib/cn'
import { toISODate } from '../../lib/format'

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const TONE = {
  Scheduled: 'bg-sky-50 text-sky-800 ring-sky-200',
  'In Progress': 'bg-amber-50 text-amber-800 ring-amber-200',
  Completed: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  Overdue: 'bg-red-50 text-red-700 ring-red-200',
  Rescheduled: 'bg-violet-50 text-violet-700 ring-violet-200',
  Requested: 'bg-neutral-100 text-neutral-700 ring-neutral-200',
  Cancelled: 'bg-neutral-100 text-neutral-400 ring-neutral-200 line-through',
}

/** Month grid that places each row on the day given by `calendar.dateKey`. */
export default function CalendarView({ rows, calendar, onOpen }) {
  const [cursor, setCursor] = useState(() => { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), 1) })
  const year = cursor.getFullYear()
  const month = cursor.getMonth()

  const byDay = useMemo(() => {
    const map = {}
    rows.forEach((r) => {
      const key = r[calendar.dateKey]
      if (!key) return
      ;(map[key] ||= []).push(r)
    })
    return map
  }, [rows, calendar.dateKey])

  // Monday-first grid, padded with the neighbouring months' days.
  const first = new Date(year, month, 1)
  const offset = (first.getDay() + 6) % 7
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells = []
  for (let i = 0; i < offset; i++) cells.push(new Date(year, month, i - offset + 1))
  for (let day = 1; day <= daysInMonth; day++) cells.push(new Date(year, month, day))
  for (let trailing = 1; cells.length % 7; trailing++) cells.push(new Date(year, month + 1, trailing))

  const todayKey = toISODate(new Date())
  const label = cursor.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
  const monthRows = rows.filter((r) => r[calendar.dateKey]?.startsWith(`${year}-${String(month + 1).padStart(2, '0')}`)).length

  return (
    <div className="rounded-2xl border border-black/5 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/5 px-4 py-3">
        <div>
          <p className="text-base font-semibold">{label}</p>
          <p className="text-xs text-neutral-500">{monthRows} visits this month</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setCursor(new Date(year, month - 1, 1))} aria-label="Previous month" icon={<ChevronLeft className="size-4" />} />
          <Button variant="outline" size="sm" onClick={() => { const t = new Date(); setCursor(new Date(t.getFullYear(), t.getMonth(), 1)) }}>Today</Button>
          <Button variant="outline" size="sm" onClick={() => setCursor(new Date(year, month + 1, 1))} aria-label="Next month" icon={<ChevronRight className="size-4" />} />
        </div>
      </div>
      <div className="grid grid-cols-7 border-b border-black/5 bg-neutral-50 text-center text-[11px] font-semibold uppercase tracking-wide text-neutral-500">
        {WEEKDAYS.map((w) => <div key={w} className="py-2">{w}</div>)}
      </div>
      <div className="grid grid-cols-7">
        {cells.map((date) => {
          const key = toISODate(date)
          const inMonth = date.getMonth() === month
          const items = byDay[key] || []
          return (
            <div key={key} className={cn('min-h-28 border-b border-r border-black/5 p-1.5', !inMonth && 'bg-neutral-50/60')}>
              <div className={cn('mb-1 flex size-6 items-center justify-center rounded-full text-xs', key === todayKey ? 'bg-ink-900 font-semibold text-gold-400' : inMonth ? 'text-neutral-700' : 'text-neutral-300')}>
                {date.getDate()}
              </div>
              <div className="space-y-1">
                {items.slice(0, 3).map((r) => (
                  <button key={r.id} type="button" onClick={() => onOpen(r)}
                    className={cn('block w-full truncate rounded-md px-1.5 py-0.5 text-left text-[11px] ring-1 transition hover:brightness-95', TONE[r[calendar.statusKey]] || 'bg-neutral-100 text-neutral-700 ring-neutral-200')}>
                    {r[calendar.timeKey] ? `${r[calendar.timeKey]} · ` : ''}{r[calendar.titleKey]}
                  </button>
                ))}
                {items.length > 3 && <p className="px-1 text-[11px] text-neutral-500">+{items.length - 3} more</p>}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
