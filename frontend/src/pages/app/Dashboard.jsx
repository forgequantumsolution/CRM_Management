import { Link } from 'react-router-dom'
import { Wrench, AlertTriangle, ArrowRight, CalendarClock, Handshake, Hourglass, IndianRupee, ListTodo, MapPin, Plane, Plus, QrCode, Receipt, Users } from 'lucide-react'
import { Avatar, Button, Card, Chart, PageHeader, StatGrid, StatusBadge } from '../../components/ui'
import { useAuth } from '../../context/AuthContext'
import RoleTag from '../../components/app/RoleTag'
import { ACTIVITY_FEED, REVENUE_TREND, WEEKLY_ACTIVITY } from '../../data/seed'
import { useResource } from '../../hooks/useResource'
import { MODULE_CONFIGS } from '../../config/modules'
import { awaitsAction } from '../../lib/workflow'
import { formatCompactCurrency, formatTime, toISODate } from '../../lib/format'

const QUICK = [
  { to: '/app/visits/new', label: 'Log visit', icon: Handshake, module: 'visits' },
  { to: '/app/expenses/new', label: 'New claim', icon: Receipt, module: 'expenses' },
  { to: '/app/tasks/new', label: 'Assign task', icon: ListTodo, module: 'tasks' },
  { to: '/app/visitors/new', label: 'Register visitor', icon: QrCode, module: 'visitors' },
  { to: '/app/tickets/new', label: 'Raise ticket', icon: Wrench, module: 'tickets' },
  { to: '/app/attendance/new', label: 'Mark attendance', icon: Users, module: 'attendance' },
  { to: '/app/clients/new', label: 'Add lead', icon: IndianRupee, module: 'clients' },
]

export default function Dashboard() {
  const { user, can, access } = useAuth()
  const { rows: tickets } = useResource('tickets')
  const { rows: team } = useResource('employees')
  const { rows: visits } = useResource('visits')
  const { rows: expenses } = useResource('expenses')
  const { rows: tasks } = useResource('tasks')
  const { rows: visitors } = useResource('visitors')
  const { rows: attendance } = useResource('attendance')

  const today = toISODate()
  const onField = team.filter((e) => e.liveStatus === 'On Field').length
  const month = today.slice(0, 7)
  const orderValue = visits.filter((v) => v.visitDate?.startsWith(month)).reduce((s, v) => s + (Number(v.orderValue) || 0), 0)
  const pendingClaims = expenses.filter((e) => e.status === 'Pending')
  const overdue = tasks.filter((t) => t.status !== 'Done' && t.dueDate < today)
  const leave = attendance.filter((a) => a.status === 'On Leave' && !a.leaveApproved)
  const expected = visitors.filter((v) => v.visitDate === today && v.status === 'Expected')

  const stats = [
    can('employees') ? { label: user.scope === 'own' ? 'My Status' : 'Agents on Field', value: user.scope === 'own' ? (team[0]?.liveStatus || '—') : `${onField} / ${team.length}`, icon: Users }
      : { label: 'My Visits this Month', value: visits.filter((v) => v.visitDate?.startsWith(month)).length, icon: Users },
    { label: 'Visits Today', value: visits.filter((v) => v.visitDate === today).length, icon: Handshake },
    { label: 'Orders this Month', value: formatCompactCurrency(orderValue), icon: IndianRupee },
    { label: 'Pending Approvals', value: pendingClaims.length + leave.length, icon: Hourglass },
  ]

  const attention = [
    { label: can('expenses', 'approve') ? 'Expense claims awaiting approval' : 'My claims pending approval', count: pendingClaims.length, to: '/app/expenses', icon: Receipt, show: can('expenses') },
    { label: 'Leave requests to approve', count: leave.length, to: '/app/attendance', icon: Plane, show: can('attendance', 'approve') },
    { label: 'Tickets awaiting your action', count: tickets.filter((t) => awaitsAction(MODULE_CONFIGS.tickets, t, access, 'tickets')).length, to: '/app/tickets', icon: Wrench, show: can('tickets') },
    { label: 'Overdue tasks', count: overdue.length, to: '/app/tasks', icon: AlertTriangle, show: can('tasks') },
    { label: 'Visitors expected today', count: expected.length, to: '/app/visitors', icon: CalendarClock, show: can('visitors') },
  ].filter((a) => a.show)
  const quick = QUICK.filter((q) => can(q.module, 'create')).slice(0, 4)

  return (
    <>
      <PageHeader
        title={`Good day, ${user.name.split(' ')[0]}`}
        subtitle={<span className="flex flex-wrap items-center gap-2">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}<RoleTag roleId={user.roleId} /><span className="text-xs">{user.scope === 'all' ? 'Organisation-wide view' : user.scope === 'team' ? 'Showing you + your team' : 'Showing your own records'}</span></span>}
        actions={can('reports') && <Button as={Link} to="/app/reports" variant="dark" rightIcon={ArrowRight}>View analytics</Button>}
      />
      <StatGrid stats={stats} />

      {quick.length > 0 && <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {quick.map((q) => (
          <Link key={q.to} to={q.to} className="group flex items-center gap-3 rounded-2xl border border-dashed border-gold-300 bg-white px-4 py-3.5 transition hover:border-solid hover:border-gold-500 hover:shadow-md">
            <span className="grid size-9 place-items-center rounded-xl bg-gold-50 text-gold-700 transition group-hover:gold-gradient group-hover:text-ink-900"><q.icon className="size-4" /></span>
            <span className="text-sm font-medium">{q.label}</span>
            <Plus className="ml-auto size-4 text-neutral-300 group-hover:text-gold-600" />
          </Link>
        ))}
      </div>}

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2" title="Weekly activity" subtitle="Visits vs orders across the team">
          <Chart type="bar" data={WEEKLY_ACTIVITY} xKey="day" series={[{ key: 'visits', label: 'Visits' }, { key: 'orders', label: 'Orders' }]} />
        </Card>
        <Card title="Needs your attention">
          <ul className="space-y-2">
            {attention.map((a) => (
              <li key={a.label}>
                <Link to={a.to} className="flex items-center gap-3 rounded-xl border border-black/5 px-3 py-3 hover:border-gold-400 hover:bg-gold-50/50">
                  <span className="grid size-9 place-items-center rounded-lg bg-ink-900 text-gold-400"><a.icon className="size-4" /></span>
                  <span className="flex-1 text-sm">{a.label}</span>
                  <span className={`min-w-7 rounded-full px-2 py-0.5 text-center text-xs font-bold ${a.count ? 'gold-gradient text-ink-900' : 'bg-neutral-100 text-neutral-400'}`}>{a.count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        {can('employees') && <Card title={user.scope === 'own' ? 'My status' : 'Team status'} action={can('tracking') && <Link to="/app/tracking" className="inline-flex items-center gap-1 text-sm font-medium text-gold-800 hover:underline"><MapPin className="size-4" />Live map</Link>}>
          <ul className="divide-y divide-black/5">
            {team.slice(0, 6).map((e) => (
              <li key={e.id}>
                <Link to={`/app/employees/${e.id}`} className="flex items-center gap-3 py-3">
                  <Avatar name={e.name} />
                  <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{e.name}</p><p className="truncate text-xs text-neutral-500">{e.region} · {e.visits || 0} visits</p></div>
                  <StatusBadge value={e.liveStatus || 'Offline'} dot />
                </Link>
              </li>
            ))}
          </ul>
        </Card>}
        <Card title="Revenue trend" subtitle="₹ lakh, last 6 months">
          <Chart type="area" data={REVENUE_TREND} xKey="month" series={[{ key: 'revenue', label: 'Revenue' }]} />
          <div className="mt-4 border-t border-black/5 pt-4">
            {can('visitors') && <p className="mb-2 text-sm font-semibold">Visitors today</p>}
            {visitors.filter((v) => v.visitDate === today).slice(0, 3).map((v) => (
              <Link key={v.id} to={`/app/visitors/${v.id}`} className="flex items-center justify-between py-1.5 text-sm hover:text-gold-800">
                <span>{v.name} <span className="text-neutral-400">· {formatTime(v.expectedTime)}</span></span><StatusBadge value={v.status} />
              </Link>
            ))}
          </div>
        </Card>
        <Card title="Recent activity">
          <ol className="relative space-y-5 border-l border-gold-200 pl-5">
            {ACTIVITY_FEED.map((f, i) => (
              <li key={i} className="relative">
                <span className="absolute -left-[25px] top-1 size-2.5 rounded-full bg-gold-500 ring-4 ring-gold-50" />
                <p className="text-sm"><span className="font-semibold">{f.who}</span> {f.what}</p>
                <p className="text-xs text-neutral-400">{f.when}</p>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </>
  )
}
