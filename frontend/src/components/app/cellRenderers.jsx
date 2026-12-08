import { Progress } from 'antd'
import { Avatar, Badge, StatusBadge } from '../ui'
import { formatCurrency, formatDate, formatNumber, formatTime, timeAgo } from '../../lib/format'
import RoleTag from './RoleTag'
import { slaInfo } from '../../lib/workflow'

/**
 * Maps a column `type` to a renderer, so table columns can be described as plain data.
 * Add a new type here once and every config-driven table can use it.
 */
const RENDERERS = {
  status: (v) => (v ? <StatusBadge value={v} /> : '—'),
  role: (v, row) => <RoleTag roleId={row.role} name={v} />,
  sla: (v, row) => { const s = slaInfo(row); return s.state === 'none' ? <span className="text-neutral-400">—</span> : <Badge tone={s.tone} dot>{s.label}</Badge> },
  ago: (v) => <span className="text-neutral-500">{v ? timeAgo(v) : 'Never'}</span>,
  currency: (v) => <span className="font-semibold">{formatCurrency(v)}</span>,
  number: (v) => formatNumber(v),
  date: (v) => formatDate(v),
  time: (v) => <span className="text-neutral-600">{v ? formatTime(v) : '—'}</span>,
  muted: (v) => <span className="text-neutral-500">{v || '—'}</span>,
  bold: (v) => <span className="font-semibold">{v}</span>,
  wrap: (v) => <span className="line-clamp-2 block max-w-md whitespace-normal text-neutral-600">{v}</span>,
  avatar: (v) => (v ? <span className="flex items-center gap-2.5"><Avatar name={v} size="sm" /><span className="font-medium">{v}</span></span> : '—'),
  progress: (v, row, col) => {
    const total = row[col.totalKey] || 1
    return (
      <span className="flex w-40 items-center gap-2">
        <Progress percent={Math.min(100, Math.round(((v || 0) / total) * 100))} size="small" showInfo={false} strokeColor="#d4af37" className="!m-0 flex-1" />
        <span className="text-xs text-neutral-500">{v || 0}/{total}</span>
      </span>
    )
  },
}

/** Turn data-only column configs into DataTable columns with render functions. */
export const buildColumns = (columns) =>
  columns.map((c) => {
    const r = RENDERERS[c.type]
    return r ? { ...c, render: (row) => r(row[c.key], row, c) } : c
  })
