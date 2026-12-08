import { useState } from 'react'
import { Modal, Tooltip } from 'antd'
import { MoreHorizontal } from 'lucide-react'
import { DynamicForm, buildInitialValues } from '../form'
import { Button, Dropdown } from '../ui'
import { useAuth } from '../../context/AuthContext'
import { useUI } from '../../context/UIContext'
import { getIcon } from '../../lib/icons'
import { transitionsFor } from '../../lib/workflow'
import { api } from '../../services/api'

/**
 * Workflow buttons for a record (approve, assign, resolve, verify, certify…).
 * - Only transitions valid for the current status AND the user's permissions are shown.
 * - Blocked ones (e.g. self-approval) are shown disabled with the reason in a tooltip.
 * - Transitions with a `form` open a Formik form in a modal; others run directly (with optional confirm).
 */
export default function WorkflowActions({ slug, config, record }) {
  const { access, user } = useAuth()
  const { toast, confirm } = useUI()
  const [active, setActive] = useState(null)
  const list = transitionsFor(config, record, access, slug)
  if (!list.length) return null

  const run = async (t, values = {}) => {
    const updated = await api.transition(slug, record.id, t.key, values)
    toast(`${t.note ? t.note(values, record) : t.label} · now ${updated.status}`)
    setActive(null)
  }
  const open = async (t) => {
    if (t.form) { setActive(t); return }
    if (t.confirm && !(await confirm({ title: t.label, message: t.confirm, confirmLabel: t.label, danger: t.variant === 'outline' }))) return
    try { await run(t) } catch (e) { toast(e.message, 'error') }
  }

  const primary = list.filter((t) => !t.secondary)
  const secondary = list.filter((t) => t.secondary && !t.blocked)

  return (
    <>
      {primary.map((t) => {
        const btn = <Button key={t.key} size="sm" variant={t.variant || 'primary'} leftIcon={getIcon(t.icon)} disabled={!!t.blocked} onClick={() => open(t)}>{t.label}</Button>
        return t.blocked ? <Tooltip key={t.key} title={t.blocked}><span>{btn}</span></Tooltip> : btn
      })}
      {secondary.length > 0 && (
        <Dropdown label="More workflow actions" trigger={<span className="inline-flex h-8 items-center gap-1 rounded-full border border-black/10 px-3 text-sm font-medium hover:border-gold-500"><MoreHorizontal className="size-4" />More</span>}
          items={secondary.map((t) => ({ label: t.label, icon: getIcon(t.icon), onClick: () => open(t), danger: t.key === 'cancel' }))} />
      )}
      <Modal open={!!active} onCancel={() => setActive(null)} footer={null} width={720} centered destroyOnHidden
        title={active && <span className="flex items-center gap-2">{(() => { const I = getIcon(active.icon); return I ? <I className="size-4 text-gold-600" /> : null })()}{active.label} · <span className="font-mono text-sm font-normal text-neutral-500">{record.id}</span></span>}>
        {active && (
          <div className="-mx-1 pt-2">
            <DynamicForm key={active.key} layout="stacked" schema={active.form} resource={slug}
              initialValues={{ ...buildInitialValues(active.form, null, user), ...(active.defaults?.(record, { user, ...access }) || {}) }}
              onSubmit={(values) => run(active, values)} onCancel={() => setActive(null)} submitLabel={active.label} />
          </div>
        )}
      </Modal>
    </>
  )
}
