import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Tag } from 'antd'
import { Avatar, DataTable, PageHeader, StatGrid } from '../../components/ui'
import { MODULE_CONFIGS } from '../../config/modules'
import { useAccess } from '../../context/AuthContext'
import { getModule } from '../../data/modules'
import { useResource } from '../../hooks/useResource'
import { downloadCSV } from '../../lib/csv'
import { formatDateTime, timeAgo, toISODate } from '../../lib/format'
import { getIcon } from '../../lib/icons'

const ACTION_COLOR = { login: 'blue', logout: 'default', create: 'green', update: 'gold', delete: 'red', approve: 'purple' }

/** Who did what, when. Entries are written by the service layer on every change and sign-in. */
export default function AuditLog() {
  const { can } = useAccess()
  const { rows, loading } = useResource('audit')
  const today = toISODate()

  const stats = useMemo(() => [
    { label: 'Events today', value: rows.filter((r) => r.at.slice(0, 10) === today).length, icon: getIcon('Activity') },
    { label: 'Sign-ins today', value: rows.filter((r) => r.action === 'login' && r.at.slice(0, 10) === today).length, icon: getIcon('LogIn') },
    { label: 'Access changes', value: rows.filter((r) => ['roles', 'users'].includes(r.module)).length, icon: getIcon('ShieldCheck') },
    { label: 'Deletions', value: rows.filter((r) => r.action === 'delete').length, icon: getIcon('Trash2') },
  ], [rows, today])

  const columns = [
    { key: 'at', label: 'When', sortable: true, render: (r) => <span title={formatDateTime(r.at)}>{formatDateTime(r.at)}<span className="block text-xs text-neutral-400">{timeAgo(r.at)}</span></span> },
    { key: 'by', label: 'User', render: (r) => <span className="flex items-center gap-2"><Avatar name={r.by} size="sm" />{r.by}</span> },
    { key: 'action', label: 'Action', render: (r) => <Tag color={ACTION_COLOR[r.action]} className="!m-0 !rounded-full !capitalize">{r.action}</Tag> },
    { key: 'module', label: 'Module', render: (r) => (r.module === 'auth' ? 'Sign-in' : getModule(r.module)?.short || r.module) },
    {
      key: 'recordId', label: 'Record', render: (r) => (r.recordId && MODULE_CONFIGS[r.module] && r.action !== 'delete'
        ? <Link className="link font-mono text-xs" to={`/app/${r.module}/${r.recordId}`}>{r.recordId}</Link>
        : <span className="font-mono text-xs text-neutral-400">{r.recordId || '—'}</span>),
    },
    { key: 'detail', label: 'Details', type: 'wrap' },
  ]

  return (
    <>
      <PageHeader title="Audit Log" subtitle="Every sign-in, change, approval and deletion, with who did it and when. Keeps the latest 500 events." />
      <StatGrid stats={stats} />
      <div className="mt-4">
        <DataTable rows={rows} loading={loading} columns={columns} pageSize={20}
          filters={[
            { key: 'action', label: 'Action', options: ['login', 'logout', 'create', 'update', 'approve', 'delete'] },
            { key: 'module', label: 'Module', options: [...new Set(rows.map((r) => r.module))] },
          ]}
          onExport={can('audit', 'export') ? (data) => downloadCSV('audit-log', data, [{ key: 'at', label: 'When' }, { key: 'by', label: 'User' }, { key: 'action', label: 'Action' }, { key: 'module', label: 'Module' }, { key: 'recordId', label: 'Record' }, { key: 'detail', label: 'Details' }]) : undefined} />
      </div>
    </>
  )
}
