import { useMemo, useState } from 'react'
import { Result } from 'antd'
import { DynamicForm, buildInitialValues } from '../components/form'
import VisitorPass from '../components/app/VisitorPass'
import { Button, Logo } from '../components/ui'
import { api } from '../services/api'

// Public self-registration page for the reception tablet (or a QR poster at the entrance).
const SCHEMA = { sections: [{ title: 'Visitor self check-in', description: 'Fill in your details to get a QR visitor pass.', fields: [
  { name: 'name', label: 'Full name', type: 'text', required: true },
  { name: 'phone', label: 'Mobile number', type: 'tel', required: true },
  { name: 'company', label: 'Company', type: 'text' },
  { name: 'visitorType', label: 'I am a', type: 'radio', options: ['Guest', 'Client', 'Vendor', 'Interview', 'Delivery'], required: true, default: 'Guest' },
  { name: 'host', label: 'Whom are you meeting?', type: 'select', optionsFrom: 'employees', required: true },
  { name: 'purpose', label: 'Purpose of visit', type: 'text', required: true },
  { name: 'photo', label: 'Take a photo', type: 'file', accept: 'image/*' },
  { name: 'ndaSigned', label: 'NDA', type: 'checkbox', description: 'I agree to the visitor policy and confidentiality terms', required: true },
  { name: 'visitDate', label: 'Date', type: 'date', default: 'today', readOnly: true },
  { name: 'expectedTime', label: 'Time', type: 'time', default: 'now', readOnly: true },
] }] }

export default function Kiosk() {
  const [pass, setPass] = useState(null)
  const [key, setKey] = useState(0)
  const initial = useMemo(() => buildInitialValues(SCHEMA, null, null), [key]) // eslint-disable-line react-hooks/exhaustive-deps

  if (api.settingsSync().kioskEnabled === false) {
    return <Result status="warning" title="Self check-in is turned off" subTitle="Please register at the front desk." className="!pt-24" />
  }

  const submit = async (values) => {
    const v = await api.publicRegisterVisitor({ ...values, passCode: `VP-${Math.random().toString(36).slice(2, 7).toUpperCase()}`, status: 'Expected', accessArea: ['Reception'] })
    setPass(v)
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="bg-ink-900 px-6 py-4"><div className="mx-auto flex max-w-3xl items-center justify-between"><Logo dark to="/kiosk" /><span className="text-sm text-neutral-400">Reception</span></div></header>
      <main className="mx-auto max-w-3xl px-4 py-8">
        {pass ? (
          <Result status="success" className="animate-fade-up !py-4"
            title={<h1 className="text-2xl font-bold">You’re registered, {pass.name.split(' ')[0]}!</h1>}
            subTitle={`Show this QR pass at the front desk. ${pass.host} has been notified.`}
            extra={<Button variant="dark" onClick={() => { setPass(null); setKey((k) => k + 1) }}>Next visitor</Button>}>
            <div className="mx-auto max-w-sm"><VisitorPass visitor={pass} compact /></div>
          </Result>
        ) : (
          <DynamicForm key={key} schema={SCHEMA} sideNav={false} initialValues={initial} onSubmit={submit} submitLabel="Get my visitor pass" />
        )}
      </main>
    </div>
  )
}
