import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Forbidden, RequireAccess } from './components/app/Access'
import ProtectedRoute from './components/app/ProtectedRoute'
import Spinner from './components/ui/Spinner'
import { useAccess } from './context/AuthContext'
import { NAV_ORDER } from './data/modules'
import AppLayout from './layouts/AppLayout'

// Route-level code splitting keeps the landing page bundle small.
const Landing = lazy(() => import('./pages/Landing'))
const Login = lazy(() => import('./pages/Login'))
const Kiosk = lazy(() => import('./pages/Kiosk'))
const NotFound = lazy(() => import('./pages/NotFound'))
const Dashboard = lazy(() => import('./pages/app/Dashboard'))
const LiveTracking = lazy(() => import('./pages/app/LiveTracking'))
const Assistant = lazy(() => import('./pages/app/Assistant'))
const Reports = lazy(() => import('./pages/app/Reports'))
const VisitorScanner = lazy(() => import('./pages/app/VisitorScanner'))
const FormBuilder = lazy(() => import('./pages/app/FormBuilder'))
const FormDetail = lazy(() => import('./pages/app/FormBuilder').then((m) => ({ default: m.FormDetail })))
const ModuleList = lazy(() => import('./pages/app/records/ModuleList'))
const RecordForm = lazy(() => import('./pages/app/records/RecordForm'))
const RecordDetail = lazy(() => import('./pages/app/records/RecordDetail'))
const Roles = lazy(() => import('./pages/admin/Roles'))
const Settings = lazy(() => import('./pages/admin/Settings'))
const AuditLog = lazy(() => import('./pages/admin/AuditLog'))

/** Send each user to their role's landing page, or the first page they can open. */
function AppHome() {
  const { can, access } = useAccess()
  const home = access?.role.home
  const first = home && can(home, 'view') ? home : NAV_ORDER.find((s) => can(s, 'view'))
  return first ? <Navigate to={`/app/${first}`} replace /> : <Forbidden message="Your role doesn’t include access to any module yet. Ask an administrator to grant permissions." />
}

const guard = (module, el, action = 'view') => <RequireAccess module={module} action={action}>{el}</RequireAccess>

export default function App() {
  return (
    <Suspense fallback={<Spinner />}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/kiosk" element={<Kiosk />} />
        <Route path="/app" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          <Route index element={<AppHome />} />
          <Route path="dashboard" element={guard('dashboard', <Dashboard />)} />
          <Route path="tracking" element={guard('tracking', <LiveTracking />)} />
          <Route path="assistant" element={guard('assistant', <Assistant />)} />
          <Route path="reports" element={guard('reports', <Reports />)} />
          <Route path="visitors/scan" element={guard('visitors', <VisitorScanner />, 'approve')} />
          <Route path="forms/new" element={guard('forms', <FormBuilder />, 'create')} />
          <Route path="forms/:id/edit" element={guard('forms', <FormBuilder />, 'edit')} />
          <Route path="forms/:id" element={guard('forms', <FormDetail />)} />
          {/* Administration */}
          <Route path="roles" element={guard('roles', <Roles />)} />
          <Route path="settings" element={guard('settings', <Settings />)} />
          <Route path="audit" element={guard('audit', <AuditLog />)} />
          {/* Every other module (incl. Users) is driven by src/config/modules/<slug>.js; pages check permissions themselves */}
          <Route path=":slug" element={<ModuleList />} />
          <Route path=":slug/new" element={<RecordForm />} />
          <Route path=":slug/:id" element={<RecordDetail />} />
          <Route path=":slug/:id/edit" element={<RecordForm />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}
