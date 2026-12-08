import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Alert, ColorPicker, Empty, Form, Input, Radio, Select, Tag, Tooltip } from 'antd'
import { Formik, useFormikContext } from 'formik'
import * as yup from 'yup'
import { Copy, Lock, Plus, Save, ShieldCheck, Trash2, Undo2, Users } from 'lucide-react'
import PermissionMatrix from '../../components/app/PermissionMatrix'
import { Avatar, Button, Card, PageHeader, Spinner } from '../../components/ui'
import { PERMISSION_MATRIX, SCOPES } from '../../config/access'
import { useAccess } from '../../context/AuthContext'
import { useUI } from '../../context/UIContext'
import { useResource } from '../../hooks/useResource'
import { SCOPE_LABEL } from '../../lib/access'
import { getModule, NAV_ORDER } from '../../data/modules'
import { api } from '../../services/api'

const schema = yup.object({
  name: yup.string().trim().required('Role name is required').max(40, 'Keep it under 40 characters'),
  description: yup.string().max(200, 'Keep it under 200 characters'),
  scope: yup.string().oneOf(SCOPES.map((s) => s.value)).required(),
  home: yup.string().nullable().test('home-allowed', 'The landing page must be a module this role can view', function (v) { return !v || this.parent.permissions?.[v]?.includes('view') }),
  permissions: yup.object().test('has-view', 'Grant View on at least one module', (p) => Object.values(p || {}).some((a) => a?.includes('view'))),
})

/** Reports Formik's dirty flag to the page (to warn before switching roles). */
function DirtyWatcher({ onChange }) {
  const { dirty } = useFormikContext()
  useEffect(() => { onChange(dirty) }, [dirty, onChange])
  return null
}

const countPerms = (p = {}) => Object.values(p).reduce((n, a) => n + (a?.length || 0), 0)
const TOTAL = Object.values(PERMISSION_MATRIX).reduce((n, a) => n + a.length, 0)
const NEW_ROLE = { id: null, name: '', description: '', scope: 'own', color: '#d4af37', permissions: { dashboard: ['view'] } }

/** Roles & Permissions: role list + Formik editor with the permission matrix. */
export default function Roles() {
  const { can, user } = useAccess()
  const { toast, confirm } = useUI()
  const [params, setParams] = useSearchParams()
  const { rows: roles, loading } = useResource('roles')
  const { rows: users } = useResource('users')
  // Selected role lives in the URL (?role=R-3) so it can be linked to from user pages.
  const selected = params.get('role') || 'R-3'
  const setSelected = (id) => setParams(id ? { role: id } : {}, { replace: true })
  const [draft, setDraft] = useState(null) // unsaved new/duplicated role
  const [dirty, setDirty] = useState(false)

  const role = draft || roles.find((r) => r.id === selected) || roles[0]
  const members = useMemo(() => users.filter((u) => role && u.role === role.id), [users, role])
  const canSave = role && (role.id ? can('roles', 'edit') : can('roles', 'create')) && !role.locked

  const pick = async (next) => {
    if (dirty && !(await confirm({ title: 'Discard changes?', message: 'You have unsaved changes to this role.', confirmLabel: 'Discard' }))) return
    setDraft(null); setDirty(false); setSelected(next)
  }
  const startNew = async (base) => {
    if (dirty && !(await confirm({ title: 'Discard changes?', message: 'You have unsaved changes to this role.', confirmLabel: 'Discard' }))) return
    setDraft(base ? { ...structuredClone(base), id: null, locked: false, name: `${base.name} (copy)` } : structuredClone(NEW_ROLE)); setDirty(false)
  }

  const save = async (values, { resetForm }) => {
    const data = { name: values.name.trim(), description: values.description, scope: values.scope, color: values.color, home: values.home || '', permissions: values.permissions }
    let saved
    try { saved = role.id ? await api.update('roles', role.id, data, `Updated permissions for ${data.name}`) : await api.create('roles', data) } catch (e) { toast(e.message, 'error'); return }
    toast(role.id ? `Role “${saved.name}” saved. Changes apply to ${members.length} user${members.length === 1 ? '' : 's'} immediately.` : `Role “${saved.name}” created`)
    setDraft(null); setDirty(false); setSelected(saved.id)
    resetForm({ values })
  }
  const remove = async () => {
    if (!(await confirm({ title: `Delete role “${role.name}”?`, message: 'This cannot be undone.', confirmLabel: 'Delete', danger: true }))) return
    try { await api.remove('roles', role.id); toast('Role deleted'); setSelected(roles.find((r) => r.id !== role.id)?.id) } catch (e) { toast(e.message, 'error') }
  }

  if (loading) return <Spinner />

  return (
    <>
      <PageHeader title="Roles & Permissions" subtitle="Control what each role can see and do, and which records it can access."
        actions={can('roles', 'create') && <Button leftIcon={Plus} onClick={() => startNew()}>New role</Button>} />

      <div className="grid gap-4 xl:grid-cols-[320px_1fr]">
        <div className="space-y-3">
          {roles.map((r) => {
            const active = !draft && role?.id === r.id
            return (
              <button key={r.id} type="button" onClick={() => pick(r.id)}
                className={`w-full rounded-2xl border bg-white p-4 text-left transition ${active ? 'border-gold-500 ring-4 ring-gold-500/15' : 'border-black/5 hover:border-gold-300'}`}>
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-xl text-white" style={{ background: r.color }}><ShieldCheck className="size-4" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1.5 font-semibold">{r.name}{r.locked && <Lock className="size-3.5 text-gold-600" />}{r.id === user.roleId && <Tag className="!m-0 !rounded-full !text-[10px]">You</Tag>}</p>
                    <p className="text-xs text-neutral-500">{SCOPE_LABEL[r.scope]} · {countPerms(r.permissions)}/{TOTAL} permissions</p>
                  </div>
                  <Tooltip title={`${r.userCount} user${r.userCount === 1 ? '' : 's'}`}><span className="flex items-center gap-1 text-xs text-neutral-500"><Users className="size-3.5" />{r.userCount}</span></Tooltip>
                </div>
              </button>
            )
          })}
          {draft && (
            <div className="rounded-2xl border-2 border-dashed border-gold-400 bg-gold-50 p-4 text-sm font-medium text-gold-900">Unsaved: {draft.name || 'New role'}</div>
          )}
        </div>

        {!role ? <Card className="min-w-0"><Empty description="Select a role" /></Card> : (
          <Formik key={role.id || 'draft'} initialValues={{ name: role.name, description: role.description || '', scope: role.scope, color: role.color || '#d4af37', home: role.home || '', permissions: role.permissions || {} }}
            validationSchema={schema} onSubmit={save}>
            {({ values, errors, touched, dirty: formDirty, isSubmitting, handleSubmit, setFieldValue, setFieldTouched, handleChange, handleBlur, resetForm }) => {
              const readOnly = !canSave
              return (
                <Form layout="vertical" component={false}>
                  <DirtyWatcher onChange={setDirty} />
                  <form onSubmit={handleSubmit} noValidate className="min-w-0 space-y-4">
                    {role.locked && <Alert type="info" showIcon icon={<Lock className="size-4" />} title="Super Admin is a system role" description="It always has every permission and can’t be edited or deleted." />}
                    {!role.locked && readOnly && <Alert type="warning" showIcon title="Read-only" description={`Your role can view roles but not ${role.id ? 'edit' : 'create'} them.`} />}

                    <Card title={role.id ? 'Role details' : 'New role'} subtitle={role.id ? `${role.id} · ${members.length} user${members.length === 1 ? '' : 's'}` : 'Define who this role is for'}
                      action={role.id && <span className="flex gap-1">
                        {can('roles', 'create') && <Button size="sm" variant="ghost" leftIcon={Copy} onClick={() => startNew(role)}>Duplicate</Button>}
                        {can('roles', 'delete') && !role.locked && <Button size="sm" variant="ghost" leftIcon={Trash2} onClick={remove} className="!text-red-600">Delete</Button>}
                      </span>}>
                      <div className="grid gap-x-5 sm:grid-cols-[1fr_auto]">
                        <Form.Item label="Role name" required validateStatus={touched.name && errors.name ? 'error' : ''} help={touched.name && errors.name}>
                          <Input name="name" value={values.name} onChange={handleChange} onBlur={handleBlur} disabled={readOnly} placeholder="e.g. Territory Manager" />
                        </Form.Item>
                        <Form.Item label="Colour">
                          <ColorPicker value={values.color} disabled={readOnly} onChange={(c) => setFieldValue('color', c.toHexString())} presets={[{ label: 'Brand', colors: ['#0a0a0a', '#92701b', '#d4af37', '#10b981', '#0ea5e9', '#8b5cf6', '#ef4444'] }]} />
                        </Form.Item>
                      </div>
                      <Form.Item label="Description" validateStatus={errors.description ? 'error' : ''} help={errors.description}>
                        <Input.TextArea name="description" value={values.description} onChange={handleChange} disabled={readOnly} autoSize={{ minRows: 2 }} placeholder="Who is this role for?" />
                      </Form.Item>
                      <Form.Item label="Landing page after sign-in" validateStatus={errors.home ? 'error' : ''} help={errors.home || 'Leave empty to open the first module the role can view.'}>
                        <Select allowClear disabled={readOnly} placeholder="First available module" value={values.home || undefined} onChange={(v) => setFieldValue('home', v || '')}
                          options={NAV_ORDER.filter((m) => values.permissions?.[m]?.includes('view')).map((m) => ({ value: m, label: getModule(m)?.short || m }))} />
                      </Form.Item>
                      <Form.Item label="Data scope" required className="!mb-0" help="Applies to records linked to people (visits, expenses, tasks…). Shared libraries like Knowledge Bank are always visible.">
                        <Radio.Group value={values.scope} disabled={readOnly} onChange={(e) => setFieldValue('scope', e.target.value)} className="!grid gap-2 sm:!grid-cols-3">
                          {SCOPES.map((s) => (
                            <Radio key={s.value} value={s.value} className={`!m-0 rounded-xl border p-3 ${values.scope === s.value ? 'border-gold-500 bg-gold-50' : 'border-black/10'}`}>
                              <span className="block font-medium">{s.label}</span><span className="block text-xs text-neutral-500">{s.help}</span>
                            </Radio>
                          ))}
                        </Radio.Group>
                      </Form.Item>
                    </Card>

                    <Card title="Permissions" subtitle={`${countPerms(values.permissions)} of ${TOTAL} granted · ticking any action also grants View`}>
                      {errors.permissions && (touched.permissions || formDirty) && <Alert className="!mb-3" type="error" showIcon title={errors.permissions} />}
                      <PermissionMatrix value={values.permissions} onChange={readOnly ? undefined : (p) => { setFieldValue('permissions', p); setFieldTouched('permissions', true, false) }} />
                    </Card>

                    {role.id && (
                      <Card title={`Users with this role (${members.length})`}>
                        {members.length === 0 ? <p className="text-sm text-neutral-500">No users have this role yet.</p> : (
                          <div className="flex flex-wrap gap-2">
                            {members.map((u) => (
                              <Link key={u.id} to={`/app/users/${u.id}`} className="flex items-center gap-2 rounded-full border border-black/5 py-1 pl-1 pr-3 text-sm hover:border-gold-400">
                                <Avatar name={u.name} size="sm" />{u.name}{u.status !== 'Active' && <span className="text-xs text-neutral-400">({u.status})</span>}
                              </Link>
                            ))}
                          </div>
                        )}
                      </Card>
                    )}

                    {canSave && (
                      <div className="sticky bottom-0 z-10 flex items-center justify-between gap-3 rounded-2xl border border-black/5 bg-white/90 px-5 py-3 shadow-lg backdrop-blur">
                        <p className="text-sm text-neutral-500">{formDirty || !role.id ? 'Unsaved changes' : 'All changes saved'}</p>
                        <div className="flex gap-2">
                          {(formDirty || draft) && <Button variant="ghost" leftIcon={Undo2} onClick={() => { if (draft) { setDraft(null); setDirty(false) } else resetForm() }}>Discard</Button>}
                          <Button type="submit" variant="dark" leftIcon={Save} loading={isSubmitting} disabled={!formDirty && !!role.id}>{role.id ? 'Save role' : 'Create role'}</Button>
                        </div>
                      </div>
                    )}
                  </form>
                </Form>
              )
            }}
          </Formik>
        )}
      </div>
    </>
  )
}
