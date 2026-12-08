import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Alert, Checkbox, Divider, Form, Input, Spin, Tooltip } from 'antd'
import { Formik } from 'formik'
import * as yup from 'yup'
import { ArrowLeft, ArrowRight, BadgeCheck, Building2, Handshake, Lock, Mail, MapPin, Receipt, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { Button, Logo } from '../components/ui'
import { DEMO_PASSWORD, useAuth } from '../context/AuthContext'
import { useUI } from '../context/UIContext'
import { initials } from '../lib/format'
import { api } from '../services/api'
import { store } from '../services/store'

const schema = yup.object({
  email: yup.string().trim().email('Enter a valid email address').required('Email is required'),
  password: yup.string().min(4, 'Password must be at least 4 characters').required('Password is required'),
  remember: yup.boolean(),
})

const YEAR = new Date().getFullYear()

const HIGHLIGHTS = [
  { icon: MapPin, title: 'Live field visibility', text: 'Real-time location, routes and visits on one map.' },
  { icon: Receipt, title: 'Approvals in a tap', text: 'Claims, leave and visitors approved from anywhere.' },
  { icon: ShieldCheck, title: 'Role-based access', text: 'Everyone sees exactly what their role allows.' },
]

const ACTIVITY = [
  { who: 'Vikram', what: 'checked in at Andheri Supermart', when: '2m', color: '#10b981' },
  { who: 'Priya', what: 'approved a ₹2,350 claim', when: '9m', color: '#d4af37' },
  { who: 'Meera', what: 'checked in a visitor at reception', when: '14m', color: '#8b5cf6' },
]

/** Decorative product preview for the brand panel. */
function PreviewCard() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl backdrop-blur-sm">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">Today</span>
        <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-medium text-emerald-400">
          <span className="relative flex size-1.5"><span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" /></span>
          Live
        </span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[{ i: Users, v: '38/46', l: 'On field' }, { i: Handshake, v: '169', l: 'Visits' }, { i: BadgeCheck, v: '94%', l: 'Coverage' }].map(({ i: I, v, l }) => (
          <div key={l} className="rounded-2xl bg-white/5 p-3">
            <I className="size-4 text-gold-400" />
            <p className="mt-2 text-xl font-bold text-white">{v}</p>
            <p className="text-[11px] text-neutral-400">{l}</p>
          </div>
        ))}
      </div>
      <ul className="mt-4 space-y-2.5">
        {ACTIVITY.map((a, i) => (
          <li key={a.who} className={`flex items-center gap-3 rounded-xl bg-white/[0.03] px-3 py-2.5 ${i === 2 ? '[@media(max-height:820px)]:hidden' : ''}`}>
            <span className="grid size-7 shrink-0 place-items-center rounded-full text-[10px] font-bold text-white" style={{ background: a.color }}>{a.who[0]}</span>
            <p className="min-w-0 flex-1 truncate text-sm text-neutral-300"><span className="font-medium text-white">{a.who}</span> {a.what}</p>
            <span className="text-[11px] text-neutral-500">{a.when}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** One-click demo sign-in tile. */
function DemoTile({ user, busy, onClick }) {
  const role = api.roleById(user.role)
  const blocked = user.status === 'Suspended'
  return (
    <Tooltip title={blocked ? 'Suspended: sign-in will be refused' : `Sign in as ${user.name}`} mouseEnterDelay={0.4}>
      <button type="button" onClick={onClick} disabled={busy}
        className={`group flex w-full items-center gap-2.5 rounded-xl border bg-white px-2.5 py-1.5 text-left transition hover:-translate-y-px hover:shadow-md disabled:opacity-60 ${blocked ? 'border-dashed border-red-200' : 'border-black/[0.07] hover:border-gold-400'}`}>
        <span className="grid size-8 shrink-0 place-items-center rounded-lg text-[11px] font-bold text-white" style={{ background: role?.color || '#a3a3a3' }}>
          {busy ? <Spin size="small" className="[&_.ant-spin-dot-item]:!bg-white" /> : initials(user.name)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] font-semibold leading-tight text-ink-900">{role?.name}</span>
          <span className="block truncate text-[11px] leading-tight text-neutral-500">
            {user.name}
          </span>
        </span>
        {user.status !== 'Active'
          ? <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${blocked ? 'bg-red-50 text-red-600' : 'bg-sky-50 text-sky-700'}`}>{user.status}</span>
          : <ArrowRight className="size-3.5 shrink-0 text-neutral-300 transition group-hover:translate-x-0.5 group-hover:text-gold-600" />}
      </button>
    </Tooltip>
  )
}

export default function Login() {
  const { user, login } = useAuth()
  const { toast } = useUI()
  const navigate = useNavigate()
  const location = useLocation()
  const [busyId, setBusyId] = useState(null)
  const [demoError, setDemoError] = useState(null)

  if (user) return <Navigate to="/app" replace />

  const afterLogin = () => navigate(location.state?.from?.pathname || '/app', { replace: true })

  const submit = async (values, { setStatus }) => {
    setStatus(null)
    try { await login(values.email, values.password); afterLogin() } catch (err) { setStatus(err.message) }
  }

  const signInAs = async (u) => {
    setBusyId(u.id); setDemoError(null)
    try { await login(u.email, DEMO_PASSWORD); afterLogin() } catch (err) { setDemoError(`${u.name}: ${err.message}`) } finally { setBusyId(null) }
  }

  const demoUsers = store.all('users')

  return (
    <div className="grid min-h-screen bg-white lg:h-screen lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:overflow-hidden">
      {/* ---------- Brand panel ---------- */}
      <aside className="relative hidden flex-col overflow-hidden bg-ink-900 px-12 py-10 lg:flex xl:px-16 [@media(max-height:820px)]:py-7">
        <div className="pointer-events-none absolute -right-32 -top-32 size-[34rem] rounded-full bg-gold-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 size-[26rem] rounded-full bg-gold-600/10 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(212,175,55,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.6)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

        <div className="relative"><Logo dark /></div>

        <div className="relative my-auto grid gap-8 py-6 [@media(max-height:820px)]:gap-6 [@media(max-height:820px)]:py-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300">
              <Sparkles className="size-3.5" />Workforce automation
            </span>
            <h1 className="mt-5 font-display text-[2.6rem] leading-[1.1] text-white xl:text-5xl">
              Run your entire field force <span className="gold-text italic">from one place.</span>
            </h1>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-neutral-400">Attendance, live tracking, visits, expenses, leads and visitors, with the right access for every role.</p>
            <div className="mt-6 flex flex-wrap gap-2 2xl:hidden">
              {HIGHLIGHTS.map((h) => (
                <span key={h.title} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-neutral-200">
                  <h.icon className="size-3.5 text-gold-400" />{h.title}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-8 2xl:grid-cols-[1fr_0.85fr] 2xl:items-center">
            <div className="max-w-md 2xl:max-w-none"><PreviewCard /></div>
            <ul className="hidden space-y-5 2xl:block">
              {HIGHLIGHTS.map((h) => (
                <li key={h.title} className="flex gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl gold-gradient text-ink-900"><h.icon className="size-4" /></span>
                  <div><p className="text-sm font-semibold text-white">{h.title}</p><p className="text-[13px] leading-snug text-neutral-400">{h.text}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative flex items-center justify-between border-t border-white/10 pt-5 text-xs text-neutral-500">
          <span className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><Lock className="size-3.5 text-gold-500" />Encrypted sessions</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="size-3.5 text-gold-500" />Audit logged</span>
          </span>
          <span>© {YEAR} FieldForcePro</span>
        </div>
      </aside>

      {/* ---------- Sign-in panel ---------- */}
      <main className="flex flex-col bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.08),transparent_55%)] px-6 py-6 sm:px-10 lg:overflow-y-auto">
        <div className="flex items-center justify-between">
          <div className="lg:hidden"><Logo /></div>
          <Link to="/" className="ml-auto flex items-center gap-1.5 text-sm text-neutral-500 hover:text-ink-900"><ArrowLeft className="size-4" />Back to website</Link>
        </div>

        <div className="mx-auto my-auto w-full max-w-[440px] py-4 [@media(max-height:820px)]:py-1">
          <h2 className="text-[28px] font-bold tracking-tight">Welcome back</h2>
          <p className="mt-1.5 text-sm text-neutral-500">Sign in to your workspace to continue.</p>

          <Formik initialValues={{ email: '', password: '', remember: true }} validationSchema={schema} onSubmit={submit}>
            {({ values, errors, touched, status, isSubmitting, handleChange, handleBlur, handleSubmit }) => (
              <Form layout="vertical" component={false} requiredMark={false}>
                <form onSubmit={handleSubmit} noValidate className="mt-6 [@media(max-height:820px)]:mt-4">
                  <Form.Item label="Work email" validateStatus={touched.email && errors.email ? 'error' : ''} help={touched.email && errors.email} className="!mb-4">
                    <Input name="email" size="large" type="email" autoComplete="email" placeholder="you@company.com" prefix={<Mail className="mr-1 size-4 text-neutral-400" />}
                      value={values.email} onChange={handleChange} onBlur={handleBlur} />
                  </Form.Item>
                  <Form.Item
                    label={<span className="flex w-full items-center justify-between">Password<a href="#" className="link text-xs" onClick={(e) => { e.preventDefault(); toast('Password reset links are sent once the backend is connected.', 'info') }}>Forgot?</a></span>}
                    validateStatus={touched.password && errors.password ? 'error' : ''} help={touched.password && errors.password}
                    className="!mb-4 [&_.ant-form-item-label>label]:w-full">
                    <Input.Password name="password" size="large" autoComplete="current-password" placeholder="Enter your password" prefix={<Lock className="mr-1 size-4 text-neutral-400" />}
                      value={values.password} onChange={handleChange} onBlur={handleBlur} />
                  </Form.Item>
                  <Checkbox name="remember" checked={values.remember} onChange={handleChange} className="!mb-4">Keep me signed in</Checkbox>
                  {status && <Alert className="!mb-4" type="error" title={status} showIcon />}
                  <Button type="submit" variant="dark" size="lg" fullWidth loading={isSubmitting} rightIcon={ArrowRight}>Sign in</Button>
                  <Button variant="ghost" fullWidth leftIcon={Building2} className="!mt-2 !h-11 !border !border-black/10 [@media(max-height:820px)]:!hidden"
                    onClick={() => toast('Single sign-on (SAML / OIDC) is available once the backend is connected.', 'info')}>
                    Sign in with company SSO
                  </Button>
                </form>
              </Form>
            )}
          </Formik>

          <Divider plain className="!my-5 [@media(max-height:820px)]:!my-3"><span className="text-xs font-medium uppercase tracking-[0.14em] text-neutral-400">or try a demo role</span></Divider>

          {demoError && <Alert className="!mb-3" type="error" showIcon title={demoError} closable onClose={() => setDemoError(null)} />}
          <div className="grid gap-2 sm:grid-cols-2">
            {demoUsers.map((u) => <DemoTile key={u.id} user={u} busy={busyId === u.id} onClick={() => signInAs(u)} />)}
          </div>
          <p className="mt-3 text-center text-xs text-neutral-400 [@media(max-height:820px)]:hidden">One click signs you in. Demo password for all accounts: <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-neutral-600">{DEMO_PASSWORD}</code></p>
        </div>

        <p className="text-center text-xs text-neutral-400">
          New to FieldForcePro? <Link to="/#contact" className="link">Book a demo</Link>
        </p>
      </main>
    </div>
  )
}
