import { Image, Rate, Table, Tag } from 'antd'
import { Check, ExternalLink, FileText, MapPin, Minus } from 'lucide-react'
import { StatusBadge } from '../ui'
import { MiniMap } from '../map'
import RoleTag from './RoleTag'
import { formatBytes, formatCurrency, formatDate, formatNumber, formatTime } from '../../lib/format'

const STATUS_FIELDS = ['status', 'stage', 'outcome', 'priority', 'type', 'saveAs']
const empty = <span className="text-neutral-400">—</span>

/** Read-only display of any form field value, chosen by the field's type (antd components). */
export default function FieldValue({ field, value }) {
  const isEmpty = value == null || value === '' || (Array.isArray(value) && value.length === 0)
  if (isEmpty && !['switch', 'checkbox'].includes(field.type)) return empty

  switch (field.type) {
    case 'currency': return <span className="font-semibold">{formatCurrency(value)}</span>
    case 'number': return <span>{formatNumber(value)}{field.unit && <span className="text-neutral-500"> {field.unit}</span>}</span>
    case 'percent': return `${value}%`
    case 'date': return formatDate(value)
    case 'time': return formatTime(value)
    case 'email': return <a className="link" href={`mailto:${value}`}>{value}</a>
    case 'tel': return <a className="link" href={`tel:${value}`}>{value}</a>
    case 'url': return <a href={value.startsWith('http') ? value : `https://${value}`} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1">{value}<ExternalLink className="size-3" /></a>
    case 'switch':
    case 'checkbox':
      return value ? <span className="inline-flex items-center gap-1 text-emerald-700"><Check className="size-4" />Yes</span> : <span className="inline-flex items-center gap-1 text-neutral-500"><Minus className="size-4" />No</span>
    case 'rating': return <Rate disabled value={value} count={field.max || 5} className="!text-base" />
    case 'multiselect': return <span className="flex flex-wrap gap-1.5">{value.map((v) => <Tag key={v} className="!m-0 !rounded-full">{v}</Tag>)}</span>
    case 'location':
      return (
        <div className="w-full max-w-md space-y-2">
          <div className="overflow-hidden rounded-xl border border-black/5"><MiniMap lat={value.lat} lng={value.lng} height={160} /></div>
          <a href={`https://maps.google.com/?q=${value.lat},${value.lng}`} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1"><MapPin className="size-4" />{value.lat}, {value.lng}</a>
        </div>
      )
    case 'file':
    case 'ocr':
      return value.url ? <Image src={value.url} alt={value.name} height={140} className="rounded-xl object-cover" /> : (
        <span className="inline-flex items-center gap-2 rounded-lg bg-neutral-100 px-3 py-1.5 text-sm"><FileText className="size-4 text-gold-700" />{value.name}{value.size ? <span className="text-xs text-neutral-500">{formatBytes(value.size)}</span> : null}</span>
      )
    case 'lineItems': {
      const fmt = (c, v) => (c.type === 'checkbox' ? (v ? <Check className="size-4 text-emerald-600" /> : <Minus className="size-4 text-neutral-300" />) : c.type === 'currency' ? formatCurrency(v) : c.type === 'date' ? formatDate(v) : v || '—')
      const total = field.totalKey ? value.reduce((s, r) => s + (Number(r[field.totalKey]) || 0), 0) : null
      return (
        <Table size="small" bordered pagination={false} rowKey="__row" dataSource={value.map((r, i) => ({ ...r, __row: i }))} scroll={{ x: 'max-content' }}
          className="[&_.ant-table-thead>tr>th]:!bg-neutral-50 [&_.ant-table-thead>tr>th]:!text-neutral-500 [&_.ant-table-thead>tr>th]:!normal-case [&_.ant-table-thead>tr>th]:!tracking-normal"
          columns={[{ title: '#', key: '#', width: 40, render: (_, __, i) => i + 1 }, ...field.columns.map((c) => ({ title: c.label, key: c.name, render: (_, r) => fmt(c, r[c.name]) }))]}
          summary={total != null ? () => (
            <Table.Summary.Row className="bg-gold-50/60 font-semibold">
              <Table.Summary.Cell index={0} /><Table.Summary.Cell index={1}>Total</Table.Summary.Cell><Table.Summary.Cell index={2}>{formatCurrency(total)}</Table.Summary.Cell>
            </Table.Summary.Row>
          ) : undefined} />
      )
    }
    case 'select':
    case 'radio':
      if (field.optionsFrom === 'roles') return <RoleTag roleId={value} />
      return STATUS_FIELDS.includes(field.name) ? <StatusBadge value={value} /> : String(value)
    default:
      return <span className="whitespace-pre-line">{String(value)}</span>
  }
}
