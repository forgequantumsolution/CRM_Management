import { useMemo, useState } from 'react'
import { Button, Input, Select, Table } from 'antd'
import { Download, Search } from 'lucide-react'
import Card from './Card'
import EmptyState from './EmptyState'

/**
 * Config-driven table on antd Table: search, dropdown filters, sorting, pagination, export and row actions.
 *
 * columns: [{ key, label, sortable?, align?, render?(row), searchable? (default true), width? }]
 * filters: [{ key, label, options: string[] }]
 * Props: rows, rowKey, loading, searchable, pageSize, toolbar, onRowClick, emptyMessage, onExport(filteredRows), rowActions(row)
 */
export default function DataTable({
  columns, rows = [], rowKey = 'id', loading = false, searchable = true, filters = [],
  pageSize = 10, toolbar, onRowClick, emptyMessage = 'Try changing your search or filters.', onExport, rowActions,
}) {
  const [query, setQuery] = useState('')
  const [filterValues, setFilterValues] = useState({})

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return rows.filter((r) =>
      Object.entries(filterValues).every(([k, v]) => !v || r[k] === v) &&
      (!q || columns.some((c) => c.searchable !== false && String(r[c.key] ?? '').toLowerCase().includes(q))))
  }, [rows, columns, query, filterValues])

  const antColumns = useMemo(() => {
    const cols = columns.map((c) => ({
      key: c.key, dataIndex: c.key, title: c.label, align: c.align, width: c.width, ellipsis: c.type === 'wrap',
      render: c.render ? (_, row) => c.render(row) : undefined,
      sorter: c.sortable ? (a, b) => {
        const x = a[c.key], y = b[c.key]
        return typeof x === 'number' && typeof y === 'number' ? x - y : String(x ?? '').localeCompare(String(y ?? ''))
      } : undefined,
    }))
    if (rowActions) cols.push({ key: '__actions', width: 56, align: 'right', render: (_, row) => <div onClick={(e) => e.stopPropagation()}>{rowActions(row)}</div> })
    return cols
  }, [columns, rowActions])

  return (
    <Card padding={false} className="overflow-hidden">
      {(searchable || filters.length > 0 || toolbar || onExport) && (
        <div className="flex flex-wrap items-center gap-3 border-b border-black/5 p-4">
          {searchable && (
            <Input allowClear value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search…" className="!w-full sm:!w-72"
              prefix={<Search className="size-4 text-neutral-400" />} />
          )}
          {filters.map((f) => (
            <Select key={f.key} allowClear placeholder={`${f.label}: All`} value={filterValues[f.key] || undefined} className="min-w-40"
              onChange={(v) => setFilterValues((s) => ({ ...s, [f.key]: v }))} options={f.options.map((o) => ({ value: o, label: o }))} />
          ))}
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden text-xs text-neutral-400 sm:inline">{filtered.length} record{filtered.length === 1 ? '' : 's'}</span>
            {onExport && <Button icon={<Download className="size-4" />} onClick={() => onExport(filtered)}>Export CSV</Button>}
            {toolbar}
          </div>
        </div>
      )}
      <Table
        rowKey={rowKey} columns={antColumns} dataSource={filtered} loading={loading} size="middle" scroll={{ x: 'max-content' }}
        pagination={filtered.length > pageSize ? { pageSize, showSizeChanger: true, pageSizeOptions: [10, 20, 50], showTotal: (t, [a, b]) => `${a}–${b} of ${t}` } : false}
        onRow={onRowClick ? (r) => ({ onClick: () => onRowClick(r), className: 'cursor-pointer' }) : undefined}
        locale={{ emptyText: <EmptyState title="No records found" message={emptyMessage} /> }}
      />
    </Card>
  )
}
