import { Timeline } from 'antd'
import { formatDateTime } from '../../lib/format'

/** Activity log on antd Timeline: items = [{ at, by, text }] */
export default function ActivityTimeline({ items = [], createdAt }) {
  const all = items.length ? items : createdAt ? [{ at: createdAt, by: 'System', text: 'Record created' }] : []
  if (!all.length) return <p className="text-sm text-neutral-500">No activity yet.</p>
  return (
    <Timeline className="!mt-2" items={all.map((a) => ({
      color: '#d4af37',
      content: <div><p className="text-sm">{a.text}</p><p className="text-xs text-neutral-400">{a.by} · {formatDateTime(a.at)}</p></div>,
    }))} />
  )
}
