import { Checkbox, Table, Tooltip } from 'antd'
import { Check, Minus } from 'lucide-react'
import { ACTIONS, PERMISSION_MATRIX } from '../../config/access'
import { getModule, SIDEBAR_GROUPS } from '../../data/modules'

/**
 * Module × action permission grid.
 * value: { [module]: action[] }   onChange(next) — omit for read-only.
 * Rules: granting any action also grants View; removing View removes everything for that module.
 */
export default function PermissionMatrix({ value = {}, onChange, readOnly = !onChange, compact = false }) {
  const has = (m, a) => value[m]?.includes(a)
  const setModule = (m, actions) => onChange({ ...value, [m]: actions })

  const toggle = (m, a, on) => {
    let next = new Set(value[m] || [])
    if (on) { next.add(a); next.add('view') } else if (a === 'view') { next = new Set() } else { next.delete(a) }
    setModule(m, PERMISSION_MATRIX[m].filter((x) => next.has(x)))
  }
  const toggleRow = (m, on) => setModule(m, on ? [...PERMISSION_MATRIX[m]] : [])
  const toggleColumn = (a, on) => {
    const next = { ...value }
    for (const m of Object.keys(PERMISSION_MATRIX)) {
      if (!PERMISSION_MATRIX[m].includes(a)) continue
      const set = new Set(next[m] || [])
      if (on) { set.add(a); set.add('view') } else if (a === 'view') { set.clear() } else { set.delete(a) }
      next[m] = PERMISSION_MATRIX[m].filter((x) => set.has(x))
    }
    onChange(next)
  }

  const applicable = (a) => Object.keys(PERMISSION_MATRIX).filter((m) => PERMISSION_MATRIX[m].includes(a))
  const colState = (a) => {
    const ms = applicable(a), n = ms.filter((m) => has(m, a)).length
    return { checked: n === ms.length && n > 0, indeterminate: n > 0 && n < ms.length }
  }

  const rows = SIDEBAR_GROUPS.flatMap((g) => [
    { key: `g-${g.label}`, group: g.label },
    ...g.slugs.filter((s) => PERMISSION_MATRIX[s]).map((s) => ({ key: s, module: s })),
  ])

  const columns = [
    {
      title: 'Module', key: 'module', fixed: 'left', width: compact ? 190 : 240,
      onCell: (r) => (r.group ? { colSpan: ACTIONS.length + 2 } : {}),
      render: (_, r) => {
        if (r.group) return <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">{r.group}</span>
        const M = getModule(r.module)
        return <span className="flex items-center gap-2.5 font-medium">{M && <M.icon className="size-4 text-gold-700" />}{M?.short || r.module}</span>
      },
    },
    ...ACTIONS.map((a) => {
      const st = colState(a.key)
      return {
        key: a.key, align: 'center', width: 88,
        title: readOnly ? a.label : <Checkbox {...st} onChange={(e) => toggleColumn(a.key, e.target.checked)}><span className="text-xs">{a.label}</span></Checkbox>,
        onCell: (r) => (r.group ? { colSpan: 0 } : {}),
        render: (_, r) => {
          if (r.group) return null
          if (!PERMISSION_MATRIX[r.module].includes(a.key)) return <span className="text-neutral-200">—</span>
          const on = has(r.module, a.key)
          if (readOnly) return on ? <Check className="mx-auto size-4 text-emerald-600" /> : <Minus className="mx-auto size-4 text-neutral-300" />
          return <Checkbox checked={on} onChange={(e) => toggle(r.module, a.key, e.target.checked)} aria-label={`${a.label} ${r.module}`} />
        },
      }
    }),
    {
      key: 'all', align: 'center', width: 70, title: readOnly ? 'Access' : 'All',
      onCell: (r) => (r.group ? { colSpan: 0 } : {}),
      render: (_, r) => {
        if (r.group) return null
        const n = (value[r.module] || []).length, total = PERMISSION_MATRIX[r.module].length
        if (readOnly) return <span className={`text-xs font-medium ${n ? 'text-ink-900' : 'text-neutral-300'}`}>{n ? (n === total ? 'Full' : `${n}/${total}`) : 'None'}</span>
        return <Tooltip title={n === total ? 'Remove all' : 'Grant all'}><Checkbox checked={n === total} indeterminate={n > 0 && n < total} onChange={(e) => toggleRow(r.module, e.target.checked)} /></Tooltip>
      },
    },
  ]

  return (
    <Table size="small" bordered pagination={false} dataSource={rows} columns={columns} rowKey="key" scroll={{ x: 'max-content' }}
      rowClassName={(r) => (r.group ? '!bg-neutral-50' : '')}
      className="[&_.ant-table-thead>tr>th]:!normal-case [&_.ant-table-thead>tr>th]:!tracking-normal" />
  )
}
