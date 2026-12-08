import { useMemo } from 'react'
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { DynamicForm, buildInitialValues } from '../../../components/form'
import { Button, PageHeader, Spinner } from '../../../components/ui'
import { MODULE_CONFIGS } from '../../../config/modules'
import { useAuth } from '../../../context/AuthContext'
import { Forbidden } from '../../../components/app/Access'
import { useUI } from '../../../context/UIContext'
import { getModule } from '../../../data/modules'
import { useRecord } from '../../../hooks/useResource'
import { api } from '../../../services/api'
import { afterSave } from '../../../services/sideEffects'

/** Create / edit page for any config-driven module. */
export default function RecordForm() {
  const { slug, id } = useParams()
  const navigate = useNavigate()
  const { user, can } = useAuth()
  const [params] = useSearchParams()
  const { toast } = useUI()
  const mod = getModule(slug)
  const config = MODULE_CONFIGS[slug]
  const { record, loading } = useRecord(slug, id)
  const isNew = !id

  // ?field=value query params prefill a new record (e.g. "Create login" from an employee profile).
  const initial = useMemo(() => {
    if (!config || (!isNew && !record)) return null
    const base = buildInitialValues(config.form, record, user)
    if (isNew) for (const [k, v] of params) if (k in base) base[k] = v
    return base
  }, [config, record, isNew, user, params])

  if (!mod || !config) return <Navigate to="/app" replace />
  if (!can(slug, isNew ? 'create' : 'edit')) return <Forbidden />
  if (!isNew && loading) return <Spinner />
  if (!isNew && !record) return <Navigate to={`/app/${slug}`} replace />

  const submit = async (values) => {
    const saved = isNew ? await api.create(slug, values) : await api.update(slug, id, values)
    const notes = await afterSave(slug, saved, { isNew })
    toast(`${config.entity} ${isNew ? 'created' : 'updated'}${notes.length ? ` · ${notes.join(' · ')}` : ''}`)
    navigate(`/app/${slug}/${saved.id}`, { replace: true })
  }

  const formId = `form-${slug}`
  return (
    <>
      <PageHeader
        breadcrumb={[{ label: mod.short, to: `/app/${slug}` }, ...(!isNew ? [{ label: record[config.titleKey] || id, to: `/app/${slug}/${id}` }] : []), { label: isNew ? 'New' : 'Edit' }]}
        title={isNew ? config.primaryAction : `Edit ${config.entity.toLowerCase()}`}
        subtitle={isNew ? <>Complete each step, then review and submit. Fields marked <span className="text-red-500">*</span> are required.</> : <><span className="font-mono">{id}</span> · changes are recorded in the activity log.</>}
        actions={<>
          <Button variant="ghost" onClick={() => navigate(isNew ? `/app/${slug}` : `/app/${slug}/${id}`)}>Cancel</Button>
          {!isNew && <Button type="submit" form={formId} variant="dark" data-submit="true">Save changes</Button>}
        </>}
      />
      <DynamicForm key={id || 'new'} formId={formId} mode={isNew ? 'create' : 'edit'} resource={slug} schema={config.form} initialValues={initial} onSubmit={submit}
        onCancel={() => navigate(isNew ? `/app/${slug}` : `/app/${slug}/${id}`)} submitLabel={isNew ? config.submitLabel || `Create ${config.entity.toLowerCase()}` : 'Save changes'} />
    </>
  )
}
