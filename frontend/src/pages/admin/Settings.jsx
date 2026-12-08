import { useEffect, useState } from 'react'
import { Alert } from 'antd'
import { DynamicForm } from '../../components/form'
import { Button, PageHeader, Spinner } from '../../components/ui'
import { SETTINGS_SCHEMA } from '../../config/settings'
import { useAccess } from '../../context/AuthContext'
import { useUI } from '../../context/UIContext'
import { formatDateTime } from '../../lib/format'
import { api } from '../../services/api'

/** Organisation configuration (Formik + antd via DynamicForm). Read-only without Settings › Edit. */
export default function Settings() {
  const { can } = useAccess()
  const { toast } = useUI()
  const [values, setValues] = useState(null)
  const [key, setKey] = useState(0)
  const editable = can('settings', 'edit')

  useEffect(() => { api.getSettings().then(setValues) }, [key])

  if (!values) return <Spinner />

  const save = async (v) => {
    await api.saveSettings(v)
    toast('Settings saved')
    setKey((k) => k + 1)
  }

  return (
    <>
      <PageHeader breadcrumb={[{ label: 'Administration' }, { label: 'Settings' }]} title="Settings" subtitle={`Organisation-wide configuration${values.updatedAt ? ` · last changed ${formatDateTime(values.updatedAt)}` : ''}`}
        actions={editable && <Button type="submit" form="settings-form" variant="dark" data-submit="true">Save settings</Button>} />
      {!editable && <Alert className="!mb-4" type="warning" showIcon title="Read-only" description="Your role can view settings but not change them." />}
      <DynamicForm key={key} schema={SETTINGS_SCHEMA} initialValues={values} onSubmit={save} submitLabel="Save settings" disabled={!editable} keepHiddenValues formId="settings-form" layout="tabs" />
    </>
  )
}
