import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { Descriptions } from 'antd'
import { ArrowLeft, Copy, Pencil, Trash2 } from 'lucide-react'
import { Avatar, Button, Card, Dropdown, IconBox, Spinner, StatusBadge } from '../../../components/ui'
import ActivityTimeline from '../../../components/app/ActivityTimeline'
import FieldValue from '../../../components/app/FieldValue'
import { DETAIL_EXTRAS } from '../../../components/app/detailExtras'
import WorkflowActions from '../../../components/app/WorkflowActions'
import { matches } from '../../../lib/metrics'
import { MODULE_CONFIGS } from '../../../config/modules'
import { useAuth } from '../../../context/AuthContext'
import { Forbidden } from '../../../components/app/Access'
import { useUI } from '../../../context/UIContext'
import { getModule } from '../../../data/modules'
import { useRecord } from '../../../hooks/useResource'
import { formatDate, formatDateTime } from '../../../lib/format'
import { getIcon } from '../../../lib/icons'
import { availableActions, resolveSet } from '../../../lib/records'
import { isVisible } from '../../../lib/validation'
import { api } from '../../../services/api'

/** Generic record page: header with status actions, module panels, all form sections, summary and activity. */
export default function RecordDetail() {
  const { slug, id } = useParams()
  const navigate = useNavigate()
  const { user, can } = useAuth()
  const { toast, confirm } = useUI()
  const mod = getModule(slug)
  const config = MODULE_CONFIGS[slug]
  const { record, loading, error } = useRecord(slug, id)

  if (!mod || !config) return <Navigate to="/app" replace />
  if (!can(slug, 'view')) return <Forbidden />
  if (loading) return <Spinner />
  if (error?.name === 'ForbiddenError') return <Forbidden message={error.message} />
  if (error || !record) return <Navigate to={`/app/${slug}`} replace />

  const update = async (patch, note, action) => { await api.update(slug, id, patch, note, { action }) }
  const runAction = async (a) => {
    if (a.confirm && !(await confirm({ title: a.label, message: a.confirm, confirmLabel: a.label, danger: a.variant === 'outline' }))) return
    await api.update(slug, id, resolveSet(a.set, user), a.note, { action: a.permission || 'edit' })
    toast(a.note || `${config.entity}: ${a.label.toLowerCase()} done`)
  }
  const remove = async () => {
    if (!(await confirm({ title: `Delete ${config.entity.toLowerCase()}?`, message: 'This cannot be undone.', confirmLabel: 'Delete', danger: true }))) return
    await api.remove(slug, id)
    toast(`${config.entity} deleted`)
    navigate(`/app/${slug}`)
  }
  const duplicate = async () => {
    // eslint-disable-next-line no-unused-vars
    const { id: _id, createdAt, updatedAt, activity, ...rest } = record
    const copy = await api.create(slug, rest)
    toast(`Duplicated as ${copy.id}`)
    navigate(`/app/${slug}/${copy.id}`)
  }

  const extras = DETAIL_EXTRAS[slug] || {}
  const status = config.statusKey && record[config.statusKey]
  const title = record[config.titleKey] || id
  const subtitle = record[config.subtitleKey]
  const actions = availableActions(config, record).filter((a) => can(slug, a.permission || 'edit'))

  return (
    <>
      <nav className="mb-2 flex items-center gap-1 text-xs text-neutral-500" aria-label="Breadcrumb">
        <Link to={`/app/${slug}`} className="inline-flex items-center gap-1 hover:text-ink-900"><ArrowLeft className="size-3.5" />{mod.short}</Link>
        <span className="text-neutral-300">/</span><span className="font-mono text-ink-900">{id}</span>
      </nav>

      <Card className="mb-4" bodyClassName="!px-5 !py-4">
        <div className="flex flex-wrap items-start gap-4">
          {config.avatarKey ? <Avatar name={record[config.avatarKey]} src={record.photo?.url} size="lg" /> : <IconBox icon={mod.icon} size="sm" className="!size-11" />}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold leading-tight tracking-tight">{title}</h1>
              {status && <StatusBadge value={status} dot />}
            </div>
            <p className="mt-0.5 text-[13px] text-neutral-500">
              <span className="font-mono">{id}</span>
              {subtitle && <> · {/^\d{4}-\d{2}-\d{2}$/.test(subtitle) ? formatDate(subtitle) : subtitle}</>}
              {record.createdAt && <> · created {formatDate(record.createdAt)}</>}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {actions.map((a) => {
              const Icon = getIcon(a.icon)
              return <Button key={a.label} size="sm" variant={a.variant || 'primary'} leftIcon={Icon} onClick={() => runAction(a)}>{a.label}</Button>
            })}
            {config.workflow && <WorkflowActions slug={slug} config={config} record={record} />}
            {can(slug, 'edit') && (!config.editableWhen || matches(record, config.editableWhen)) && <Button size="sm" variant={config.workflow ? 'ghost' : 'dark'} leftIcon={Pencil} onClick={() => navigate(`/app/${slug}/${id}/edit`)}>Edit</Button>}
            {(can(slug, 'create') || can(slug, 'delete')) && (
              <Dropdown items={[
                { label: 'Duplicate', icon: Copy, onClick: duplicate, hidden: !can(slug, 'create') || ['visitors', 'users'].includes(slug) },
                { label: 'Delete', icon: Trash2, onClick: remove, danger: true, hidden: !can(slug, 'delete') },
              ]} />
            )}
          </div>
        </div>
      </Card>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="min-w-0 space-y-4 xl:col-span-2">
          {extras.main && <extras.main record={record} config={config} update={update} can={can} />}
          {config.form.sections.map((s) => {
            const fields = s.fields.filter((f) => f.type !== 'ocr' && isVisible(f, record))
            if (!fields.length) return null
            return (
              <Card key={s.title} title={s.title}>
                <Descriptions layout="vertical" column={{ xs: 1, sm: 2, xxl: 3 }} colon={false} size="small"
                  styles={{ label: { fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#a3a3a3' } }}
                  items={fields.map((f) => ({
                    key: f.name, label: f.label,
                    span: ['textarea', 'lineItems', 'multiselect', 'file', 'location'].includes(f.type) ? 'filled' : 1,
                    children: <div className="w-full text-sm"><FieldValue field={f} value={record[f.name]} /></div>,
                  }))} />
              </Card>
            )
          })}
        </div>
        <div className="space-y-4">
          {extras.side && <extras.side record={record} config={config} update={update} can={can} />}
          <Card title="Record info">
            <Descriptions column={1} size="small" colon={false} items={[
              { key: 'id', label: 'ID', children: <span className="font-mono">{id}</span> },
              { key: 'c', label: 'Created', children: formatDateTime(record.createdAt) },
              { key: 'u', label: 'Last updated', children: formatDateTime(record.updatedAt || record.createdAt) },
            ]} />
          </Card>
          <Card title="Activity"><ActivityTimeline items={record.activity} createdAt={record.createdAt} /></Card>
        </div>
      </div>
    </>
  )
}
