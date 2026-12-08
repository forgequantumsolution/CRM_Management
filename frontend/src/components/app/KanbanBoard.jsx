import { useNavigate } from 'react-router-dom'
import { Empty } from 'antd'
import { Avatar, Badge, StatusBadge } from '../ui'
import { slaInfo } from '../../lib/workflow'
import { timeAgo } from '../../lib/format'

const COLUMN_TONE = { 'Pending Approval': '#d4af37', Approved: '#0ea5e9', Assigned: '#6366f1', 'In Progress': '#f59e0b', 'On Hold': '#a3a3a3', Reopened: '#ef4444', Resolved: '#0a0a0a', Verified: '#10b981', Closed: '#059669' }

/** Read-only Kanban board grouped by status. Cards open the record. */
export default function KanbanBoard({ slug, rows, columns, groupBy = 'status', titleKey = 'title' }) {
  const navigate = useNavigate()
  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {columns.map((col) => {
        const items = rows.filter((r) => r[groupBy] === col)
        return (
          <div key={col} className="flex w-72 shrink-0 flex-col rounded-2xl bg-neutral-100/80 p-2.5">
            <div className="mb-2 flex items-center gap-2 px-1.5">
              <span className="size-2 rounded-full" style={{ background: COLUMN_TONE[col] || '#a3a3a3' }} />
              <span className="text-[13px] font-semibold">{col}</span>
              <span className="ml-auto rounded-full bg-white px-2 text-xs font-medium text-neutral-500">{items.length}</span>
            </div>
            <div className="max-h-[560px] space-y-2 overflow-y-auto">
              {items.length === 0 && <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={<span className="text-xs text-neutral-400">Nothing here</span>} className="!my-4" />}
              {items.map((r) => {
                const sla = slaInfo(r)
                return (
                  <button key={r.id} type="button" onClick={() => navigate(`/app/${slug}/${r.id}`)}
                    className="w-full rounded-xl border border-black/5 bg-white p-3 text-left shadow-sm transition hover:-translate-y-px hover:border-gold-400 hover:shadow-md">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-neutral-400">{r.id}</span>
                      {r.priority && <StatusBadge value={r.priority} />}
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-[13px] font-semibold leading-snug">{r[titleKey]}</p>
                    <p className="mt-1 truncate text-[11px] text-neutral-500">{r.category}{r.site ? ` · ${r.site}` : ''}</p>
                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      {r.assignee ? <span className="flex min-w-0 items-center gap-1.5 text-[11px] text-neutral-600"><Avatar name={r.assignee} size="sm" /><span className="truncate">{r.assignee}</span></span>
                        : <span className="text-[11px] text-neutral-400">Raised {timeAgo(r.createdAt)}</span>}
                      {sla.state !== 'none' && <Badge tone={sla.tone}>{sla.label}</Badge>}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
