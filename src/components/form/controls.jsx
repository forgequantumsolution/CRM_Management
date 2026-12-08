/**
 * Custom antd-based controls used by FormikField for the richer field types.
 * Each is a controlled component: { value, onChange, disabled }.
 */
import { useState } from 'react'
import { Button, Checkbox, DatePicker, Input, InputNumber, Select, Table, Typography, Upload } from 'antd'
import { FieldArray } from 'formik'
import dayjs from 'dayjs'
import { Crosshair, FileText, ImagePlus, MapPin, Plus, ScanLine, Trash2, Upload as UploadIcon, X } from 'lucide-react'
import { formatBytes, formatCurrency } from '../../lib/format'
import { fileToValue } from './fileValue'
import { MiniMap } from '../map'

/* ---------- File / image upload (antd Upload.Dragger) ---------- */
export function FileUpload({ value, onChange, accept, disabled, status }) {
  if (value) {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-black/10 bg-neutral-50 p-2.5">
        {value.url ? <img src={value.url} alt="" className="size-11 rounded-lg object-cover" /> : <span className="grid size-11 place-items-center rounded-lg bg-ink-900 text-gold-400"><FileText className="size-5" /></span>}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{value.name}</p>
          {value.size ? <p className="text-xs text-neutral-500">{formatBytes(value.size)}</p> : null}
        </div>
        {!disabled && <Button type="text" danger icon={<X className="size-4" />} onClick={() => onChange(null)} aria-label="Remove file" />}
      </div>
    )
  }
  return (
    <Upload.Dragger accept={accept} disabled={disabled} showUploadList={false} multiple={false}
      beforeUpload={(file) => { fileToValue(file).then(onChange); return false }}
      className={`[&_.ant-upload-btn]:!py-2.5 ${status === 'error' ? '[&_.ant-upload-drag]:!border-red-400' : ''}`}>
      <div className="flex items-center justify-center gap-3 py-0.5 text-left">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-gold-50 text-gold-700">
          {accept?.startsWith('image') ? <ImagePlus className="size-[18px]" /> : <UploadIcon className="size-[18px]" />}
        </span>
        <span><span className="block text-[13px] font-medium">Click or drop to upload</span><span className="block text-[11px] text-neutral-500">{accept?.startsWith('image') ? 'PNG or JPG' : 'Any document or image'}</span></span>
      </div>
    </Upload.Dragger>
  )
}

/* ---------- GPS capture ---------- */
export function LocationCapture({ value, onChange, disabled }) {
  const [busy, setBusy] = useState(false)
  const capture = () => {
    setBusy(true)
    const fallback = () => { onChange({ lat: +(19.07 + Math.random() * 0.1).toFixed(5), lng: +(72.87 + Math.random() * 0.1).toFixed(5), simulated: true }); setBusy(false) }
    if (!navigator.geolocation) return fallback()
    navigator.geolocation.getCurrentPosition(
      (p) => { onChange({ lat: +p.coords.latitude.toFixed(5), lng: +p.coords.longitude.toFixed(5), accuracy: Math.round(p.coords.accuracy) }); setBusy(false) },
      fallback, { timeout: 5000 },
    )
  }
  return (
    <div className="space-y-3">
    <div className="flex flex-wrap items-center gap-3">
      <Button color="primary" variant="outlined" icon={<Crosshair className="size-4" />} loading={busy} disabled={disabled} onClick={capture}>
        {value ? 'Recapture' : 'Capture current location'}
      </Button>
      {value && (
        <Typography.Text type="secondary" className="flex items-center gap-1.5">
          <MapPin className="size-4 text-gold-600" />{value.lat}, {value.lng}
          {value.simulated && <span className="text-xs">(simulated)</span>}{value.accuracy && <span className="text-xs">±{value.accuracy} m</span>}
        </Typography.Text>
      )}
    </div>
    {value && <div className="overflow-hidden rounded-xl border border-black/10"><MiniMap lat={value.lat} lng={value.lng} height={200} /></div>}
    </div>
  )
}

/* ---------- Repeating line items (Formik FieldArray + antd Table) ---------- */
export function LineItems({ field, value = [], setValue, resolveOptions, disabled }) {
  const blank = () => Object.fromEntries(field.columns.map((c) => [c.name, c.type === 'checkbox' ? false : '']))
  const total = field.totalKey ? value.reduce((s, r) => s + (Number(r[field.totalKey]) || 0), 0) : null
  const setCell = (i, k, v) => setValue(value.map((r, j) => (j === i ? { ...r, [k]: v } : r)))

  const cell = (c, r, i) => {
    const v = r[c.name]
    switch (c.type) {
      case 'checkbox': return <Checkbox checked={!!v} disabled={disabled} onChange={(e) => setCell(i, c.name, e.target.checked)} />
      case 'select': return <Select className="w-full" allowClear placeholder="Select…" disabled={disabled} value={v || undefined} onChange={(x) => setCell(i, c.name, x ?? '')} options={resolveOptions(c).map((o) => ({ value: o, label: o }))} />
      case 'date': return <DatePicker className="w-full" disabled={disabled} value={v ? dayjs(v) : null} onChange={(d) => setCell(i, c.name, d ? d.format('YYYY-MM-DD') : '')} />
      case 'number':
      case 'currency': return <InputNumber className="!w-full" min={0} disabled={disabled} prefix={c.type === 'currency' ? '₹' : undefined} value={v === '' ? null : v} onChange={(x) => setCell(i, c.name, x ?? '')} />
      default: return <Input disabled={disabled} placeholder={c.placeholder} value={v} onChange={(e) => setCell(i, c.name, e.target.value)} />
    }
  }

  return (
    <FieldArray name={field.name}>
      {({ push, remove }) => (
        <div className="overflow-hidden rounded-xl border border-black/10">
          {value.length > 0 && (
            <Table size="small" pagination={false} rowKey="__row" dataSource={value.map((r, i) => ({ ...r, __row: i }))} scroll={{ x: 'max-content' }} className="[&_.ant-table-thead>tr>th]:!bg-neutral-50 [&_.ant-table-thead>tr>th]:!text-neutral-500 [&_.ant-table-thead>tr>th]:!normal-case [&_.ant-table-thead>tr>th]:!tracking-normal"
              columns={[
                { title: '#', key: '#', width: 40, render: (_, __, i) => <span className="text-xs text-neutral-400">{i + 1}</span> },
                ...field.columns.map((c) => ({ title: c.label, key: c.name, width: c.width || (c.type === 'checkbox' ? 70 : 160), render: (_, r, i) => cell(c, r, i) })),
                { key: 'x', width: 48, render: (_, __, i) => !disabled && <Button type="text" danger size="small" icon={<Trash2 className="size-4" />} onClick={() => remove(i)} aria-label="Remove row" /> },
              ]} />
          )}
          <div className="flex items-center justify-between bg-neutral-50/60 px-3 py-2">
            {!disabled ? <Button type="link" icon={<Plus className="size-4" />} onClick={() => push(blank())} className="!px-1">Add {field.itemLabel || 'row'}</Button> : <span />}
            {total != null && <span className="text-sm">Total: <b>{formatCurrency(total)}</b></span>}
          </div>
        </div>
      )}
    </FieldArray>
  )
}

/* ---------- Business-card OCR (simulated): upload fills sibling fields ---------- */
const SAMPLE_CARDS = [
  { name: 'Aditya Rao', designation: 'Purchase Manager', company: 'Zenith Paints Ltd', phone: '+91 98450 12345', email: 'aditya.rao@zenithpaints.in', website: 'www.zenithpaints.in', address: 'Plot 14, MIDC Andheri East, Mumbai 400093' },
  { name: 'Kavya Menon', designation: 'Head of Operations', company: 'Coastal Logistics', phone: '+91 99870 55432', email: 'kavya@coastallogistics.com', website: 'www.coastallogistics.com', address: '3rd Floor, Trade Centre, BKC, Mumbai 400051' },
  { name: 'Harish Bhatt', designation: 'Director', company: 'Bhatt Agro Foods', phone: '+91 97690 77881', email: 'harish@bhattagro.in', website: 'www.bhattagro.in', address: 'Gat No. 112, Chakan, Pune 410501' },
]

export function OcrUpload({ value, onChange, setValues, disabled }) {
  const [busy, setBusy] = useState(false)
  const scan = async (val) => {
    onChange(val)
    if (!val) return
    setBusy(true)
    await new Promise((r) => setTimeout(r, 1400)) // simulated OCR call
    setValues((v) => ({ ...v, ...SAMPLE_CARDS[Math.floor(Math.random() * SAMPLE_CARDS.length)] }), true)
    setBusy(false)
  }
  return (
    <div className="space-y-2">
      <FileUpload value={value} onChange={scan} accept="image/*" disabled={disabled} />
      {busy && <p className="flex items-center gap-2 text-sm text-gold-800"><ScanLine className="size-4 animate-pulse" />Reading card with AI… fields will fill automatically.</p>}
    </div>
  )
}
