import { useMemo, useState } from 'react'
import { Segmented } from 'antd'
import { CalendarDays, Columns3, Table2 } from 'lucide-react'
import KanbanBoard from '../../../components/app/KanbanBoard'
import CalendarView from '../../../components/app/CalendarView'
import { awaitsAction } from '../../../lib/workflow'
import { matches } from '../../../lib/metrics'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { Copy, Eye, Monitor, Pencil, Plus, QrCode, Trash2 } from 'lucide-react'
import { Button, Card, Chart, DataTable, Dropdown, PageHeader, StatGrid } from '../../../components/ui'
import { buildColumns } from '../../../components/app/cellRenderers'
import { MODULE_CONFIGS } from '../../../config/modules'
import { useAccess } from '../../../context/AuthContext'
import { useUI } from '../../../context/UIContext'
import { Forbidden } from '../../../components/app/Access'
import { getModule } from '../../../data/modules'
import { useResource } from '../../../hooks/useResource'
import { downloadCSV } from '../../../lib/csv'
import { getIcon } from '../../../lib/icons'
import { computeMetric, formatMetric, groupRows } from '../../../lib/metrics'
import { api } from '../../../services/api'

/** Module home: live dashboard (stats + charts computed from records) and the records table. */
export default function ModuleList() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { toast, confirm } = useUI()
  const { can, access } = useAccess()
  const [queue, setQueue] = useState('all')
  const [view, setView] = useState('table')
  const mod = getModule(slug)
  const config = MODULE_CONFIGS[slug]
  const { rows, loading } = useResource(slug)

  const columns = useMemo(() => (config ? buildColumns(config.columns) : []), [config])
  const stats = useMemo(() => (config?.stats || []).map((s) => ({
    label: s.label, icon: getIcon(s.icon), value: loading ? '…' : formatMetric(computeMetric(rows, s), s.format) + (s.suffix || ''),
  })), [config, rows, loading])

  if (!mod || !config) return <Navigate to="/app" replace />
  if (!can(slug, 'view')) return <Forbidden />
  const allow = { create: can(slug, 'create'), edit: can(slug, 'edit'), delete: can(slug, 'delete'), export: can(slug, 'export') }
  const filters = config.filters?.map((f) => (f.optionsFrom ? { ...f, options: api.options(f.optionsFrom) } : f))
  // Work queues for workflow modules (e.g. "Awaiting my action").
  const me = access?.employeeName
  const queueFilter = (q) => (q.key === 'all' ? () => true : q.key === 'mine' ? (r) => awaitsAction(config, r, access, slug) : (r) => q.where(r, me))
  const queues = config.queues?.map((q) => ({ ...q, count: rows.filter(queueFilter(q)).length }))
  const activeQueue = queues?.find((q) => q.key === queue)
  const shown = activeQueue ? rows.filter(queueFilter(activeQueue)) : rows

  const remove = async (r) => {
    if (!(await confirm({ title: `Delete ${config.entity.toLowerCase()}?`, message: `“${r[config.titleKey] || r.id}” will be permanently deleted.`, confirmLabel: 'Delete', danger: true }))) return
    await api.remove(slug, r.id)
    toast(`${config.entity} deleted`)
  }
  const duplicate = async (r) => {
    // eslint-disable-next-line no-unused-vars
    const { id, createdAt, updatedAt, activity, ...rest } = r
    const copy = await api.create(slug, { ...rest, [config.titleKey]: `${r[config.titleKey]} (copy)` })
    toast(`Duplicated as ${copy.id}`)
  }

  return (
    <>
      <PageHeader
        title={mod.name}
        subtitle={config.subtitle}
        actions={<>
          {slug === 'visitors' && <>
            {allow.create && <Button as={Link} to="/kiosk" target="_blank" variant="ghost" leftIcon={Monitor}>Self check-in kiosk</Button>}
            {can('visitors', 'approve') && <Button as={Link} to="/app/visitors/scan" variant="outline" leftIcon={QrCode}>Scan QR Pass</Button>}
          </>}
          {allow.create && <Button as={Link} to={`/app/${slug}/new`} leftIcon={Plus}>{config.primaryAction}</Button>}
        </>}
      />
      <StatGrid stats={stats} />

      {config.charts?.length > 0 && (
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {config.charts.map((c) => (
            <Card key={c.title} title={c.title}>
              {loading ? <div className="h-[210px] animate-pulse rounded-xl bg-neutral-100" />
                : <Chart type={c.type} height={210} data={groupRows(rows, c)} xKey="name" series={[{ key: 'value', label: c.title }]} />}
            </Card>
          ))}
        </div>
      )}

      {(queues || config.board || config.calendar) && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          {queues ? <Segmented value={queue} onChange={setQueue} options={queues.map((q) => ({ value: q.key, label: <span className="px-1">{q.label}<span className={`ml-1.5 rounded-full px-1.5 text-[11px] ${q.key === 'mine' && q.count ? 'bg-gold-500 text-ink-900' : 'opacity-60'}`}>{q.count}</span></span> }))} /> : <span />}
          {(config.board || config.calendar) && <Segmented value={view} onChange={setView} options={[
            { value: 'table', label: <span className="flex items-center gap-1.5 px-1"><Table2 className="size-4" />Table</span> },
            config.board && { value: 'board', label: <span className="flex items-center gap-1.5 px-1"><Columns3 className="size-4" />Board</span> },
            config.calendar && { value: 'calendar', label: <span className="flex items-center gap-1.5 px-1"><CalendarDays className="size-4" />Calendar</span> },
          ].filter(Boolean)} />}
        </div>
      )}

      {view === 'calendar' && config.calendar ? (
        <div className="mt-3"><CalendarView rows={shown} calendar={config.calendar} onOpen={(r) => navigate(`/app/${slug}/${r.id}`)} /></div>
      ) : view === 'board' && config.board ? (
        <div className="mt-3"><KanbanBoard slug={slug} rows={shown} columns={config.board.columns} groupBy={config.board.groupBy} titleKey={config.titleKey} /></div>
      ) : (
      <div className={queues || config.board ? 'mt-3' : 'mt-4'}>
        <DataTable
          columns={columns} rows={shown} loading={loading} filters={filters}
          onRowClick={(r) => navigate(`/app/${slug}/${r.id}`)}
          onExport={allow.export ? (data) => downloadCSV(`${slug}-${new Date().toISOString().slice(0, 10)}`, data, [{ key: 'id', label: 'ID' }, ...config.columns]) : undefined}
          emptyMessage={`No ${config.entity.toLowerCase()}s match. Try clearing filters or add a new one.`}
          rowActions={(r) => (
            <Dropdown items={[
              { label: 'View details', icon: Eye, onClick: () => navigate(`/app/${slug}/${r.id}`) },
              { label: 'Edit', icon: Pencil, onClick: () => navigate(`/app/${slug}/${r.id}/edit`), hidden: !allow.edit || (config.editableWhen && !matches(r, config.editableWhen)) },
              { label: 'Duplicate', icon: Copy, onClick: () => duplicate(r), hidden: !allow.create || ['visitors', 'users'].includes(slug) || !!config.workflow },
              { label: 'Delete', icon: Trash2, onClick: () => remove(r), danger: true, hidden: !allow.delete },
            ]} />
          )}
        />
      </div>
      )}
    </>
  )
}
