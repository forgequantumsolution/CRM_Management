import { useEffect, useMemo, useRef, useState } from 'react'
import { Form, Steps, Tabs } from 'antd'
import { Formik, useFormikContext } from 'formik'
import { ArrowLeft, ArrowRight, ClipboardCheck, Pencil } from 'lucide-react'
import FieldValue from '../app/FieldValue'
import Button from '../ui/Button'
import FormikField from './FormikField'
import { buildValidationSchema } from '../../lib/formSchema'
import { toISODate, toTime } from '../../lib/format'
import { isVisible, validateField } from '../../lib/validation'
import { api } from '../../services/api'
import { useUI } from '../../context/UIContext'

/** Resolve dynamic defaults: 'today', 'now', 'currentUser', 'code:PREFIX'. */
export function resolveDefault(def, user) {
  if (def === 'today') return toISODate()
  if (def === 'now') return toTime()
  // Owner fields hold employee names, so default to the signed-in user's linked employee.
  if (def === 'currentUser') return user?.employeeName || ''
  if (typeof def === 'string' && def.startsWith('code:')) return `${def.slice(5)}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`
  return structuredClone(def)
}

/** Initial Formik values for a schema, optionally from an existing record. */
export function buildInitialValues(schema, record, user) {
  const v = {}
  for (const f of schema.sections.flatMap((s) => s.fields)) {
    v[f.name] = record?.[f.name] ?? (f.default !== undefined ? resolveDefault(f.default, user)
      : f.type === 'multiselect' || f.type === 'lineItems' ? [] : f.type === 'switch' || f.type === 'checkbox' ? false : '')
  }
  return record ? { ...record, ...v } : v
}

/** Scrolls to the first invalid field after a failed submit. */
function ScrollToError() {
  const { submitCount, isValid, errors } = useFormikContext()
  const last = useRef(0)
  useEffect(() => {
    if (submitCount > last.current && !isValid) {
      const first = Object.keys(errors)[0]
      document.querySelector(`[data-field="${first}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
    last.current = submitCount
  }, [submitCount, isValid, errors])
  return null
}

const SECTION_CARD = 'overflow-hidden rounded-2xl bg-white shadow-[0_4px_20px_-12px_rgba(0,0,0,0.12)] ring-1 ring-black/[0.06]'
const GRID = 'grid gap-x-4 gap-y-4 px-5 py-4 md:grid-cols-2 xl:grid-cols-3'

/** Section card: compact header + responsive field grid. */
function SectionCard({ section, number, children, action }) {
  return (
    <section className={SECTION_CARD}>
      <header className="flex items-center gap-3 border-b border-black/5 px-5 py-3">
        {number != null && <span className="grid size-6 shrink-0 place-items-center rounded-md bg-ink-900 text-[11px] font-bold text-gold-300">{number}</span>}
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold leading-tight">{section.title}</h2>
          {section.description && <p className="mt-0.5 truncate text-xs text-neutral-500">{section.description}</p>}
        </div>
        {action}
      </header>
      {children}
    </section>
  )
}

/**
 * Form body in one of three layouts:
 *  - wizard (default, multi-section): horizontal stepper on top, one step at a time, Back/Next, final Review step
 *  - tabs: horizontal tabs on top, free navigation, save any time (good for settings)
 *  - stacked: all sections in one column (single-section forms, kiosk, previews)
 */
function FormBody({ schema, layout, mode, header, onCancel, submitLabel, resource, disabled, formId }) {
  const { values, errors, touched, submitCount, isSubmitting, isValid, handleSubmit, validateForm, setTouched } = useFormikContext()
  const resolveOptions = (f) => (f.optionsFrom ? api.options(f.optionsFrom, { resource, field: f.name }) : f.options || [])
  const sections = schema.sections.filter((s) => s.fields.some((f) => isVisible(f, values)))
  const fieldsOf = (s) => s.fields.filter((f) => isVisible(f, values))
  const isEdit = mode === 'edit'
  const effLayout = sections.length < 2 ? 'stacked' : layout

  const wizard = effLayout === 'wizard'
  const reviewIndex = sections.length // the extra "Review" step
  const [step, setStep] = useState(0)
  const [maxVisited, setMaxVisited] = useState(isEdit ? reviewIndex : 0)
  const topRef = useRef(null)
  const cur = Math.min(step, wizard ? reviewIndex : sections.length - 1)

  const reqStats = (s) => {
    const req = fieldsOf(s).filter((f) => f.required)
    return { total: req.length, done: req.filter((f) => !validateField(f, values[f.name], values)).length }
  }
  const all = sections.map(reqStats).reduce((a, b) => ({ total: a.total + b.total, done: a.done + b.done }), { total: 0, done: 0 })
  const sectionHasError = (s) => fieldsOf(s).some((f) => errors[f.name] && (touched[f.name] || submitCount > 0))
  const errorCount = submitCount > 0 ? Object.keys(errors).length : 0

  const goTo = (i) => { setStep(i); setMaxVisited((m) => Math.max(m, i)); requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })) }

  // Next: validate only the current step's fields.
  const next = async () => {
    const fs = fieldsOf(sections[cur])
    const errs = await validateForm()
    setTouched({ ...touched, ...Object.fromEntries(fs.map((f) => [f.name, true])) }, false)
    const bad = fs.find((f) => errs[f.name])
    if (bad) { document.querySelector(`[data-field="${bad.name}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }); return }
    goTo(cur + 1)
  }

  // After a failed submit, jump to the first step/tab that has an error.
  const lastSubmit = useRef(0)
  useEffect(() => {
    if (submitCount > lastSubmit.current && !isValid && effLayout !== 'stacked') {
      const idx = sections.findIndex((s) => fieldsOf(s).some((f) => errors[f.name]))
      if (idx >= 0) { setStep(idx); setMaxVisited((m) => Math.max(m, idx)) }
    }
    lastSubmit.current = submitCount
  }, [submitCount, isValid]) // eslint-disable-line react-hooks/exhaustive-deps

  // Enter/Next submits the step; only the last step (or an explicit "Save" button) submits the form.
  const onSubmit = (e) => {
    e.preventDefault()
    const direct = e.nativeEvent?.submitter?.dataset?.submit === 'true'
    if (wizard && cur < reviewIndex && !direct) { next(); return }
    handleSubmit(e)
  }

  const fieldsGrid = (s) => (
    <div className={GRID}>
      {fieldsOf(s).map((f) => <FormikField key={f.name} field={f} resolveOptions={resolveOptions} disabled={disabled} />)}
    </div>
  )

  /* ---------- Review step ---------- */
  const review = (
    <div className="space-y-3">
      {sections.map((s, i) => (
        <SectionCard key={s.title} section={s} number={i + 1}
          action={<button type="button" onClick={() => goTo(i)} className="link inline-flex items-center gap-1 text-xs"><Pencil className="size-3.5" />Edit</button>}>
          <dl className="grid gap-x-6 gap-y-3 px-5 py-4 sm:grid-cols-2 xl:grid-cols-3">
            {fieldsOf(s).filter((f) => f.type !== 'ocr').map((f) => (
              <div key={f.name} className={['textarea', 'lineItems', 'location'].includes(f.type) ? 'sm:col-span-2 xl:col-span-3' : ''}>
                <dt className="text-[11px] font-medium uppercase tracking-wider text-neutral-400">{f.label}</dt>
                <dd className={`mt-1 text-sm ${errors[f.name] ? 'text-red-600' : ''}`}>{errors[f.name] ? errors[f.name] : <FieldValue field={f} value={values[f.name]} />}</dd>
              </div>
            ))}
          </dl>
        </SectionCard>
      ))}
    </div>
  )

  /* ---------- Bottom action bar ---------- */
  const isLast = !wizard || cur === reviewIndex
  const footer = !disabled && (
    <div className="sticky bottom-3 z-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-black/[0.08] bg-white px-4 py-2.5 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.25)]">
      <p className="text-[13px]">
        {errorCount > 0
          ? <span className="font-medium text-red-600">Please fix {errorCount} field{errorCount > 1 ? 's' : ''} highlighted in red.</span>
          : wizard
            ? <span className="text-neutral-500">Step <b className="text-ink-900">{cur + 1}</b> of {reviewIndex + 1}{all.total ? ` · ${all.done}/${all.total} required complete` : ''}</span>
            : <span className="text-neutral-500">{all.total ? `${all.done} of ${all.total} required fields complete` : 'All fields are optional'}</span>}
      </p>
      <div className="flex gap-2">
        {wizard && cur > 0 && <Button variant="ghost" leftIcon={ArrowLeft} onClick={() => goTo(cur - 1)}>Back</Button>}
        {!wizard && onCancel && <Button variant="ghost" onClick={onCancel}>Cancel</Button>}
        {wizard && isEdit && !isLast && <Button type="submit" variant="outline" data-submit="true" loading={isSubmitting}>Save changes</Button>}
        {isLast
          ? <Button type="submit" variant="dark" data-submit="true" loading={isSubmitting}>{submitLabel}</Button>
          : <Button type="submit" variant="dark" rightIcon={ArrowRight}>{cur === reviewIndex - 1 ? 'Review' : `Next: ${sections[cur + 1]?.title}`}</Button>}
      </div>
    </div>
  )

  /* ---------- Layouts ---------- */
  let body
  if (wizard) {
    const items = [
      ...sections.map((s, i) => {
        const st = reqStats(s)
        const err = i <= maxVisited && i !== cur && sectionHasError(s)
        return {
          title: s.title,
          content: st.total ? `${st.done}/${st.total} required` : 'Optional',
          status: err ? 'error' : i === cur ? 'process' : i < maxVisited || (st.total && st.done === st.total && i <= maxVisited) ? 'finish' : 'wait',
          disabled: i > maxVisited,
        }
      }),
      { title: 'Review', content: 'Check & submit', icon: <ClipboardCheck className="size-5" />, status: cur === reviewIndex ? 'process' : 'wait', disabled: reviewIndex > maxVisited },
    ]
    body = (
      <>
        <div className="sticky top-16 z-20 -mx-1 rounded-2xl bg-white/95 px-5 py-4 shadow-[0_4px_20px_-12px_rgba(0,0,0,0.15)] ring-1 ring-black/[0.06] backdrop-blur">
          <Steps size="small" current={cur} items={items} onChange={(i) => (i <= maxVisited ? goTo(i) : null)} responsive
            className="[&_.ant-steps-item-content]:!text-[11px]" />
        </div>
        {cur === reviewIndex ? review : (
          <SectionCard section={sections[cur]} number={cur + 1}>{fieldsGrid(sections[cur])}</SectionCard>
        )}
      </>
    )
  } else if (effLayout === 'tabs') {
    body = (
      <div className={SECTION_CARD}>
        <Tabs activeKey={String(cur)} onChange={(k) => setStep(Number(k))} className="[&_.ant-tabs-nav]:!mb-0 [&_.ant-tabs-nav]:px-5"
          items={sections.map((s, i) => ({
            key: String(i),
            label: <span className={sectionHasError(s) ? 'text-red-600' : ''}>{s.title}{sectionHasError(s) && ' •'}</span>,
            children: (
              <>
                {s.description && <p className="border-b border-black/5 px-5 py-2.5 text-xs text-neutral-500">{s.description}</p>}
                {fieldsGrid(s)}
              </>
            ),
          }))} />
      </div>
    )
  } else {
    body = sections.map((s, i) => <SectionCard key={s.title} section={s} number={sections.length > 1 ? i + 1 : null}>{fieldsGrid(s)}</SectionCard>)
  }

  return (
    <Form layout="vertical" component={false} requiredMark>
      <form id={formId} onSubmit={onSubmit} noValidate className="min-w-0 space-y-4">
        <div ref={topRef} className="scroll-mt-20" />
        {header}
        {body}
        {footer}
      </form>
      {effLayout === 'stacked' && <ScrollToError />}
    </Form>
  )
}

/**
 * Schema-driven form: Formik (state) + Yup (validation, generated from the schema) + Ant Design (UI).
 * schema: { sections: [{ title, description, fields: [FieldConfig] }] }
 * FieldConfig: { name, label, type, required, options | optionsFrom, default, showIf, span, help, min, max, pattern, validate, columns (lineItems) … }
 * Props: initialValues, onSubmit(values) -> Promise, onCancel, submitLabel, header,
 *        layout: 'wizard' (stepper, default) | 'tabs' | 'stacked'; mode: 'create' | 'edit' (edit can jump between steps and save anytime);
 *        sideNav={false} is kept for compatibility and means layout 'stacked',
 *        resource (module slug: scopes owner-field options), disabled (read-only view),
 *        keepHiddenValues (don't clear fields hidden by showIf; useful for settings),
 *        formId (lets a button outside the form submit it, e.g. in the page header)
 */
export default function DynamicForm({ schema, initialValues, onSubmit, onCancel, submitLabel = 'Save', sideNav = true, header, resource, disabled = false, keepHiddenValues = false, formId, layout = 'wizard', mode = 'create' }) {
  const { toast } = useUI()
  const fields = useMemo(() => schema.sections.flatMap((s) => s.fields), [schema])
  const validationSchema = useMemo(() => buildValidationSchema(fields), [fields])

  const submit = async (values, helpers) => {
    // Clear values of hidden conditional fields before saving.
    const clean = { ...values }
    if (!keepHiddenValues) for (const f of fields) if (!isVisible(f, values)) clean[f.name] = Array.isArray(clean[f.name]) ? [] : ''
    // Service errors (permission, validation) are shown to the user; the form stays filled so they can fix and retry.
    try { await onSubmit(clean, helpers) } catch (err) { helpers.setStatus(err.message); toast(err.message, 'error') } finally { helpers.setSubmitting(false) }
  }

  return (
    <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={submit} enableReinitialize={false}>
      <FormBody schema={schema} layout={sideNav === false ? 'stacked' : layout} mode={mode} header={header} onCancel={onCancel} submitLabel={submitLabel} resource={resource} disabled={disabled} formId={formId} />
    </Formik>
  )
}
