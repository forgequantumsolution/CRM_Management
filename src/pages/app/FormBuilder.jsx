import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowDown, ArrowUp, Calendar, CheckSquare, CircleDot, Copy, Hash, IndianRupee, List, ListChecks, MapPin, Paperclip, Phone, Mail, Star, Trash2, Type, AlignLeft, ToggleRight, Clock, Eye, Pencil } from 'lucide-react'
import { Button as AntButton, Checkbox, Input as AntInput, Tooltip } from 'antd'
import { DynamicForm, buildInitialValues } from '../../components/form'
import { Button, Card, Input, PageHeader, Select, Spinner, Tabs } from '../../components/ui'
import { useAuth } from '../../context/AuthContext'
import { useUI } from '../../context/UIContext'
import { cn } from '../../lib/cn'
import { api } from '../../services/api'

// Field palette: every type the DynamicForm engine supports can be dropped into a custom form.
const PALETTE = [
  { type: 'text', label: 'Short text', icon: Type }, { type: 'textarea', label: 'Long text', icon: AlignLeft },
  { type: 'number', label: 'Number', icon: Hash }, { type: 'currency', label: 'Amount (₹)', icon: IndianRupee },
  { type: 'select', label: 'Dropdown', icon: List }, { type: 'radio', label: 'Single choice', icon: CircleDot },
  { type: 'multiselect', label: 'Multiple choice', icon: ListChecks }, { type: 'checkbox', label: 'Checkbox', icon: CheckSquare },
  { type: 'switch', label: 'Yes / No toggle', icon: ToggleRight }, { type: 'date', label: 'Date', icon: Calendar },
  { type: 'time', label: 'Time', icon: Clock }, { type: 'rating', label: 'Rating', icon: Star },
  { type: 'tel', label: 'Phone', icon: Phone }, { type: 'email', label: 'Email', icon: Mail },
  { type: 'file', label: 'Photo / file', icon: Paperclip }, { type: 'location', label: 'GPS location', icon: MapPin },
]
const HAS_OPTIONS = ['select', 'radio', 'multiselect']
const slugify = (s, i) => (s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'field') + '_' + i

export default function FormBuilder() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { toast } = useUI()
  const [meta, setMeta] = useState({ name: '', category: 'Audit', description: '', status: 'Draft' })
  const [fields, setFields] = useState([])
  const [selected, setSelected] = useState(null)
  const [tab, setTab] = useState('build')
  const [loading, setLoading] = useState(!!id)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!id) return
    api.get('forms', id).then((f) => { setMeta({ name: f.name, category: f.category, description: f.description || '', status: f.status }); setFields(f.fields || []); setLoading(false) })
  }, [id])

  if (loading) return <Spinner />

  const add = (p) => {
    const f = { name: slugify(p.label, fields.length + 1), label: p.label, type: p.type, required: false, ...(HAS_OPTIONS.includes(p.type) && { options: ['Option 1', 'Option 2'] }), ...(p.type === 'file' && { accept: 'image/*' }) }
    setFields([...fields, f]); setSelected(fields.length)
  }
  const patch = (i, p) => setFields(fields.map((f, j) => (j === i ? { ...f, ...p } : f)))
  const move = (i, d) => { const n = [...fields]; [n[i], n[i + d]] = [n[i + d], n[i]]; setFields(n); setSelected(i + d) }
  const removeField = (i) => { setFields(fields.filter((_, j) => j !== i)); setSelected(null) }
  const dup = (i) => { const n = [...fields]; n.splice(i + 1, 0, { ...fields[i], name: slugify(fields[i].label, fields.length + 1) }); setFields(n); setSelected(i + 1) }

  const save = async (status = meta.status) => {
    if (!meta.name.trim()) return toast('Give the form a name first', 'error')
    if (!fields.length) return toast('Add at least one field', 'error')
    setSaving(true)
    const data = { ...meta, status, fields }
    const rec = id ? await api.update('forms', id, data) : await api.create('forms', { ...data, owner: user.name, responses: 0 })
    setSaving(false)
    toast(status === 'Active' ? 'Form published to the field app' : 'Form saved')
    navigate(`/app/forms/${rec.id}`)
  }

  const sel = selected != null ? fields[selected] : null
  const schema = { sections: [{ title: meta.name || 'Untitled form', description: meta.description, fields }] }

  return (
    <>
      <PageHeader breadcrumb={[{ label: 'Dynamic Forms', to: '/app/forms' }, { label: id ? 'Edit form' : 'New form' }]} title={id ? `Edit: ${meta.name}` : 'Form builder'} subtitle="Pick fields from the left, set them up on the right, then preview and publish."
        actions={<>
          <Tabs tabs={[{ value: 'build', label: 'Build' }, { value: 'preview', label: 'Preview' }]} value={tab} onChange={setTab} />
          <Button variant="ghost" loading={saving} onClick={() => save('Draft')}>Save draft</Button>
          <Button loading={saving} onClick={() => save('Active')}>Publish</Button>
        </>} />

      {tab === 'preview' ? (
        <div className="mx-auto max-w-2xl">
          {fields.length ? <DynamicForm key={JSON.stringify(fields)} schema={schema} sideNav={false} initialValues={buildInitialValues(schema, null, user)} submitLabel="Submit (preview)" onSubmit={async () => toast('Preview only: response not saved', 'info')} />
            : <Card className="p-10 text-center text-sm text-neutral-500">Add fields to preview the form.</Card>}
        </div>
      ) : (
        <div className="grid gap-4 xl:grid-cols-[240px_1fr_300px]">
          <Card className="h-fit p-4 xl:sticky xl:top-24">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">Add field</p>
            <div className="grid grid-cols-2 gap-2 xl:grid-cols-1">
              {PALETTE.map((p) => (
                <Button key={p.type} variant="ghost" onClick={() => add(p)} leftIcon={p.icon} className="!justify-start !rounded-xl !border !border-black/5 hover:!border-gold-400 [&_svg]:text-gold-700">{p.label}</Button>
              ))}
            </div>
          </Card>

          <div className="space-y-4">
            <Card className="p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Form name *" value={meta.name} onChange={(e) => setMeta({ ...meta, name: e.target.value })} placeholder="e.g. Outlet Audit Checklist" />
                <Select label="Category" value={meta.category} onChange={(v) => setMeta({ ...meta, category: v })} options={['Audit', 'Survey', 'Feedback', 'Service', 'Inspection', 'Other']} />
                <Input className="sm:col-span-2" label="Description" value={meta.description} onChange={(e) => setMeta({ ...meta, description: e.target.value })} placeholder="Shown to agents above the form" />
              </div>
            </Card>
            {fields.length === 0 && <Card className="border-2 border-dashed p-12 text-center text-sm text-neutral-500">Click a field type on the left to start building.</Card>}
            {fields.map((f, i) => {
              const P = PALETTE.find((p) => p.type === f.type)
              return (
                <div key={i} onClick={() => setSelected(i)} className={cn('group cursor-pointer rounded-2xl border bg-white p-4 transition', selected === i ? 'border-gold-500 ring-4 ring-gold-500/15' : 'border-black/5 hover:border-gold-300')}>
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-xl bg-ink-900 text-gold-400">{P && <P.icon className="size-4" />}</span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{f.label}{f.required && <span className="text-gold-600"> *</span>}</p>
                      <p className="text-xs text-neutral-500">{P?.label}{f.options ? ` · ${f.options.length} options` : ''}{f.showIf ? ' · conditional' : ''}</p>
                    </div>
                    <div className="flex gap-0.5 opacity-60 group-hover:opacity-100" onClick={(e) => e.stopPropagation()}>
                      <Tooltip title="Move up"><AntButton type="text" size="small" disabled={i === 0} onClick={() => move(i, -1)} icon={<ArrowUp className="size-4" />} /></Tooltip>
                      <Tooltip title="Move down"><AntButton type="text" size="small" disabled={i === fields.length - 1} onClick={() => move(i, 1)} icon={<ArrowDown className="size-4" />} /></Tooltip>
                      <Tooltip title="Duplicate"><AntButton type="text" size="small" onClick={() => dup(i)} icon={<Copy className="size-4" />} /></Tooltip>
                      <Tooltip title="Delete"><AntButton type="text" size="small" danger onClick={() => removeField(i)} icon={<Trash2 className="size-4" />} /></Tooltip>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <Card className="h-fit p-5 xl:sticky xl:top-24">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">Field settings</p>
            {!sel ? <p className="text-sm text-neutral-500">Select a field to edit its settings.</p> : (
              <div className="space-y-4">
                <Input label="Label" value={sel.label} onChange={(e) => patch(selected, { label: e.target.value })} />
                <Input label="Help text" value={sel.help || ''} onChange={(e) => patch(selected, { help: e.target.value })} />
                {!['checkbox', 'switch', 'rating', 'file', 'location', 'multiselect', 'radio'].includes(sel.type) && <Input label="Placeholder" value={sel.placeholder || ''} onChange={(e) => patch(selected, { placeholder: e.target.value })} />}
                {HAS_OPTIONS.includes(sel.type) && (
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-ink-700">Options (one per line)</label>
                    <AntInput.TextArea autoSize={{ minRows: 4 }} value={(sel.options || []).join('\n')} onChange={(e) => patch(selected, { options: e.target.value.split('\n') })} onBlur={(e) => patch(selected, { options: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean) })} />
                  </div>
                )}
                {['number', 'currency'].includes(sel.type) && (
                  <div className="grid grid-cols-2 gap-3">
                    <Input label="Min" type="number" value={sel.min ?? ''} onChange={(e) => patch(selected, { min: e.target.value === '' ? undefined : Number(e.target.value) })} />
                    <Input label="Max" type="number" value={sel.max ?? ''} onChange={(e) => patch(selected, { max: e.target.value === '' ? undefined : Number(e.target.value) })} />
                  </div>
                )}
                <Checkbox checked={!!sel.required} onChange={(e) => patch(selected, { required: e.target.checked })}>Required</Checkbox>
                <div className="border-t border-black/5 pt-4">
                  <p className="mb-2 text-sm font-medium">Show only if…</p>
                  <Select value={sel.showIf?.field || ''} onChange={(v) => patch(selected, { showIf: v ? { field: v, equals: fields.find((x) => x.name === v)?.options?.[0] || '' } : undefined })}
                    options={[{ value: '', label: 'Always show' }, ...fields.filter((x, j) => j < selected && HAS_OPTIONS.slice(0, 2).includes(x.type)).map((x) => ({ value: x.name, label: x.label }))]} />
                  {sel.showIf && (
                    <Select className="mt-2" value={sel.showIf.equals} onChange={(v) => patch(selected, { showIf: { ...sel.showIf, equals: v } })}
                      options={(fields.find((x) => x.name === sel.showIf.field)?.options || []).map((o) => ({ value: o, label: `equals “${o}”` }))} />
                  )}
                  <p className="mt-1.5 text-xs text-neutral-400">Only dropdown / single-choice fields above this one can be used.</p>
                </div>
              </div>
            )}
          </Card>
        </div>
      )}
    </>
  )
}

// Detail page for a form: preview/fill it (saves a response) and see past responses.
export function FormDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, can } = useAuth()
  const { toast } = useUI()
  const [form, setForm] = useState(null)
  const [responses, setResponses] = useState([])
  const [tab, setTab] = useState('fill')
  const [formKey, setFormKey] = useState(0)

  useEffect(() => {
    api.get('forms', id).then(setForm).catch(() => navigate('/app/forms'))
    api.list('form-responses').then((r) => setResponses(r.filter((x) => x.formId === id)))
  }, [id, navigate, formKey])

  if (!form) return <Spinner />
  const schema = { sections: [{ title: form.name, description: form.description, fields: form.fields || [] }] }
  const submit = async (values) => {
    await api.submitFormResponse(id, values)
    toast('Response submitted')
    setFormKey((k) => k + 1)
  }

  return (
    <>
      <Link to="/app/forms" className="mb-4 inline-flex items-center gap-1 text-sm text-neutral-500 hover:text-ink-900">← All forms</Link>
      <PageHeader title={form.name} subtitle={`${form.category} · ${(form.fields || []).length} fields · ${form.responses || 0} responses · ${form.status}`}
        actions={<>
          <Tabs tabs={[{ value: 'fill', label: 'Fill form' }, { value: 'responses', label: 'Responses', count: responses.length }]} value={tab} onChange={setTab} />
          {can('forms', 'edit') && <Button variant="dark" leftIcon={Pencil} onClick={() => navigate(`/app/forms/${id}/edit`)}>Edit form</Button>}
        </>} />
      {tab === 'fill' ? (
        <div className="mx-auto max-w-2xl">
          <DynamicForm key={formKey} schema={schema} sideNav={false} initialValues={buildInitialValues(schema, null, user)} submitLabel="Submit response" onSubmit={submit} />
        </div>
      ) : (
        <Card padding={false} className="overflow-x-auto">
          {responses.length === 0 ? <p className="p-10 text-center text-sm text-neutral-500"><Eye className="mx-auto mb-2 size-6 text-gold-500" />No responses captured in this demo yet. Submit one from “Fill form”.</p> : (
            <table className="w-full text-sm">
              <thead className="bg-ink-900 text-left text-xs uppercase tracking-wider text-gold-300"><tr><th className="px-4 py-3">Submitted by</th>{form.fields.map((f) => <th key={f.name} className="px-4 py-3">{f.label}</th>)}</tr></thead>
              <tbody className="divide-y divide-black/5">
                {responses.map((r) => (
                  <tr key={r.id}><td className="px-4 py-3 font-medium">{r.submittedBy}</td>{form.fields.map((f) => {
                    const v = r.values[f.name]
                    return <td key={f.name} className="px-4 py-3">{v == null || v === '' ? '—' : typeof v === 'object' ? (Array.isArray(v) ? v.join(', ') : v.name || `${v.lat}, ${v.lng}`) : String(v)}</td>
                  })}</tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>
      )}
    </>
  )
}
