/**
 * Module-specific panels shown on a record's detail page, keyed by module slug.
 * Each receives { record, config, update(patch, note) }. Main = above the field sections; side = right column.
 */
import { Link, useNavigate } from 'react-router-dom'
import { Alert, Checkbox, Descriptions, Progress, Rate, Steps, Table } from 'antd'
import { AlarmClock, Award, ClipboardList, ExternalLink, KeyRound, ListPlus, Lock, ShieldCheck, Sparkles, UserPlus, Video, Wrench } from 'lucide-react'
import { useState } from 'react'
import CertificateModal from './Certificate'
import { slaInfo } from '../../lib/workflow'
import PermissionMatrix from './PermissionMatrix'
import RoleTag from './RoleTag'
import { SCOPE_LABEL } from '../../lib/access'
import { Avatar, Badge, Button, Card, StatusBadge } from '../ui'
import RelatedRecords from './RelatedRecords'
import VisitorPass from './VisitorPass'
import { useUI } from '../../context/UIContext'
import { useResource } from '../../hooks/useResource'
import { cn } from '../../lib/cn'
import { formatCurrency, formatDateTime, timeAgo, toISODate } from '../../lib/format'
import { api } from '../../services/api'

/** Status pipeline on antd Steps. `failed` shows an error state on the current step. */
function Stepper({ steps, current, onSelect, failed }) {
  const idx = Math.max(0, steps.indexOf(current))
  return (
    <Steps size="small" current={idx} status={failed ? 'error' : idx === steps.length - 1 ? 'finish' : 'process'}
      onChange={onSelect ? (i) => onSelect(steps[i]) : undefined}
      items={steps.map((s, i) => ({ title: s, description: failed && i === idx ? failed : undefined, disabled: !onSelect }))} />
  )
}

const Kpi = ({ label, value, sub }) => (
  <div className="rounded-xl bg-neutral-50 p-4"><p className="text-xs text-neutral-500">{label}</p><p className="mt-1 text-xl font-bold">{value}</p>{sub && <p className="text-xs text-neutral-400">{sub}</p>}</div>
)

/* ---------------- Visitors ---------------- */
function VisitorMain({ record }) {
  return (
    <div className="space-y-4">
      <VisitorPass visitor={record} />
      <Card title="Visit log">
        <div className="grid gap-3 sm:grid-cols-3">
          <Kpi label="Status" value={record.status} />
          <Kpi label="Checked in" value={record.checkInAt ? formatDateTime(record.checkInAt) : '—'} />
          <Kpi label="Checked out" value={record.checkOutAt ? formatDateTime(record.checkOutAt) : '—'} />
        </div>
      </Card>
    </div>
  )
}

/* ---------------- Clients ---------------- */
const STAGES = ['New', 'Qualified', 'Proposal', 'Negotiation', 'Won']
function ClientMain({ record, update, can }) {
  return (
    <Card title="Deal pipeline" subtitle={can('clients', 'edit') ? 'Click a stage to move the deal' : undefined}>
      <Stepper steps={STAGES} current={record.stage} failed={record.stage === 'Lost' && `Lost${record.lostReason ? `: ${record.lostReason}` : ''}`}
        onSelect={can('clients', 'edit') ? (s) => s !== record.stage && update({ stage: s, ...(s === 'Won' && { type: 'Customer', probability: 100 }) }) : undefined} />
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <Kpi label="Deal value" value={formatCurrency(record.value)} />
        <Kpi label="Win probability" value={`${record.probability ?? 0}%`} />
        <Kpi label="Weighted value" value={formatCurrency(((record.value || 0) * (record.probability || 0)) / 100)} />
      </div>
    </Card>
  )
}
const ClientSide = ({ record }) => <>
  <RelatedRecords resource="visits" field="client" value={record.company} title="Visits" dateKey="visitDate" />
  <RelatedRecords resource="tasks" field="client" value={record.company} title="Tasks" dateKey="dueDate" />
</>

/* ---------------- Expenses ---------------- */
function ExpenseMain({ record }) {
  return (
    <Card title="Approval flow">
      <Stepper steps={['Pending', 'Approved', 'Reimbursed']} current={record.status === 'Rejected' ? 'Pending' : record.status} failed={record.status === 'Rejected' && 'Rejected'} />
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <Kpi label="Claim amount" value={formatCurrency(record.amount)} />
        <Kpi label="Items" value={(record.items || []).length} />
        <Kpi label="Approver" value={record.approver || '—'} />
      </div>
    </Card>
  )
}

/* ---------------- Tasks ---------------- */
function TaskMain({ record, update, can }) {
  const list = record.checklist || []
  const done = list.filter((c) => c.done).length
  const toggle = (i) => update({ checklist: list.map((c, j) => (j === i ? { ...c, done: !c.done } : c)) }, `Checklist: “${list[i].item}” ${list[i].done ? 'unchecked' : 'completed'}`)
  return (
    <Card title="Checklist" subtitle={`${done} of ${list.length} steps done`}>
      <Progress percent={list.length ? Math.round((done / list.length) * 100) : 0} strokeColor="#d4af37" className="!mb-4" />
      {list.length === 0 ? <p className="text-sm text-neutral-500">No checklist steps.</p> : (
        <div className="space-y-2">
          {list.map((c, i) => (
            <div key={i} className="rounded-xl border border-black/5 px-4 py-3 hover:border-gold-400">
              <Checkbox checked={!!c.done} disabled={!can('tasks', 'edit')} onChange={() => toggle(i)}><span className={cn(c.done && 'text-neutral-400 line-through')}>{c.item}</span></Checkbox>
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}

/* ---------------- Employees ---------------- */
function EmployeeMain({ record }) {
  const { rows: att } = useResource('attendance')
  const { rows: visits } = useResource('visits')
  const { rows: tasks } = useResource('tasks')
  const { rows: exp } = useResource('expenses')
  const mine = (rows, k) => rows.filter((r) => r[k] === record.name)
  const present = mine(att, 'employee').filter((a) => ['Present', 'Late', 'Half Day'].includes(a.status)).length
  return (
    <Card title="Performance snapshot">
      <div className="grid gap-3 sm:grid-cols-4">
        <Kpi label="Days present" value={present} sub="last 5 working days" />
        <Kpi label="Visits logged" value={mine(visits, 'agent').length} />
        <Kpi label="Open tasks" value={mine(tasks, 'assignee').filter((t) => t.status !== 'Done').length} />
        <Kpi label="Expenses claimed" value={formatCurrency(mine(exp, 'employee').reduce((s, e) => s + (e.amount || 0), 0))} />
      </div>
    </Card>
  )
}
/* ---------------- Employee: login access ---------------- */
function LoginAccess({ record, can }) {
  const { rows: users } = useResource('users')
  if (!can('users', 'view')) return null
  const account = users.find((u) => u.employee === record.name)
  const q = new URLSearchParams({ name: record.name, email: record.email || '', phone: record.phone || '', employee: record.name, status: 'Invited' })
  return (
    <Card title="Login access" action={<KeyRound className="size-4 text-gold-600" />}>
      {account ? (
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between"><RoleTag roleId={account.role} /><StatusBadge value={account.status} /></div>
          <p className="text-neutral-500">{account.email} · last sign-in {account.lastLogin ? timeAgo(account.lastLogin) : 'never'}</p>
          <Link to={`/app/users/${account.id}`} className="link text-sm">Manage access →</Link>
        </div>
      ) : (
        <>
          <p className="mb-4 text-sm text-neutral-500">{record.name.split(' ')[0]} can’t sign in yet.</p>
          {can('users', 'create') && <Button fullWidth leftIcon={UserPlus} to={`/app/users/new?${q}`}>Create login</Button>}
        </>
      )}
    </Card>
  )
}

/* ---------------- Users ---------------- */
function UserMain({ record }) {
  const role = api.roleById(record.role)
  return (
    <Card title="Effective permissions" subtitle={role ? `From role “${role.name}” · data scope: ${SCOPE_LABEL[role.scope]}` : 'No role'}
      action={role && <Link to={`/app/roles?role=${role.id}`} className="link text-sm">Edit role</Link>}>
      {role?.locked && <p className="mb-3 flex items-center gap-2 rounded-xl bg-neutral-50 px-3 py-2 text-sm"><Lock className="size-4 text-gold-600" />Super Admin has unrestricted access to everything.</p>}
      {role && <PermissionMatrix value={role.permissions} readOnly compact />}
    </Card>
  )
}
function UserSide({ record }) {
  return (
    <Card title="Sign-in & security" action={<ShieldCheck className="size-4 text-gold-600" />}>
      <Descriptions column={1} size="small" colon={false} items={[
        { key: 'r', label: 'Role', children: <RoleTag roleId={record.role} /> },
        { key: 'l', label: 'Last sign-in', children: record.lastLogin ? formatDateTime(record.lastLogin) : 'Never' },
        { key: '2', label: '2FA', children: record.twoFactor ? 'Enabled' : 'Off' },
        { key: 'p', label: 'Password', children: record.mustChangePassword ? 'Change required' : 'Set' },
        { key: 'e', label: 'Employee', children: record.employee || '—' },
      ]} />
    </Card>
  )
}

const EmployeeSide = ({ record, can }) => <>
  <LoginAccess record={record} can={can} />
  <RelatedRecords resource="tasks" field="assignee" value={record.name} title="Tasks" dateKey="dueDate" />
  <RelatedRecords resource="visits" field="agent" value={record.name} title="Visits" dateKey="visitDate" />
</>

/* ---------------- Campaigns ---------------- */
function CampaignMain({ record }) {
  const pct = record.targetReach ? Math.min(100, Math.round((record.reach / record.targetReach) * 100)) : 0
  return (
    <Card title="Campaign performance">
      <p className="text-sm">Reach vs target</p>
      <Progress percent={pct} strokeColor={{ '0%': '#ecc95b', '100%': '#b8901f' }} className="!mb-5" />
      <div className="grid gap-3 sm:grid-cols-4">
        <Kpi label="Reach" value={(record.reach || 0).toLocaleString('en-IN')} sub={`target ${(record.targetReach || 0).toLocaleString('en-IN')}`} />
        <Kpi label="Conversions" value={(record.conversions || 0).toLocaleString('en-IN')} />
        <Kpi label="Conversion rate" value={`${record.conversionRate || 0}%`} />
        <Kpi label="Cost / conversion" value={record.conversions ? formatCurrency(record.budget / record.conversions) : '—'} />
      </div>
    </Card>
  )
}

/* ---------------- Beat planning ---------------- */
function BeatMain({ record }) {
  const outlets = record.outlets || []
  return (
    <Card title="Route" subtitle={`${outlets.length} outlets · ${record.covered || 0} covered`}>
      <ol className="relative space-y-3 border-l-2 border-dashed border-gold-300 pl-6">
        {outlets.map((o, i) => (
          <li key={i} className="relative">
            <span className={cn('absolute -left-[33px] grid size-6 place-items-center rounded-full text-[10px] font-bold', i < (record.covered || 0) ? 'bg-gold-500 text-ink-900' : 'bg-white text-neutral-500 ring-2 ring-neutral-200')}>{i + 1}</span>
            <p className="text-sm font-medium">{o.outlet}</p>
            <p className="text-xs text-neutral-500">{o.address}{o.priority ? ` · ${o.priority} priority` : ''}{o.minutes ? ` · ${o.minutes} min` : ''}</p>
          </li>
        ))}
      </ol>
    </Card>
  )
}

/* ---------------- Meetings ---------------- */
function MeetingMain({ record, can }) {
  const navigate = useNavigate()
  const { toast } = useUI()
  const { rows: moms } = useResource('mom')
  const existing = moms.find((m) => m.meeting === record.title)
  const generate = async () => {
    const m = await api.create('mom', {
      meeting: record.title, date: record.date, durationMin: Number(record.durationMin) || 30, attendees: record.participants || [],
      summary: `The team reviewed “${record.title}”. Key points were discussed against the agenda, with agreement on next steps and owners.`,
      decisions: [{ decision: 'Proceed with the proposed plan' }],
      actionItems: [{ task: 'Share meeting deck with participants', owner: record.host, due: toISODate() }, { task: 'Schedule follow-up meeting', owner: record.host, due: toISODate(new Date(Date.now() + 7 * 864e5)) }],
    })
    toast('AI minutes generated')
    navigate(`/app/mom/${m.id}`)
  }
  return (
    <Card>
      <div className="flex flex-wrap items-center gap-4">
        <span className="grid size-12 place-items-center rounded-2xl gold-gradient text-ink-900"><Video className="size-6" /></span>
        <div className="flex-1">
          <p className="font-semibold">{record.mode === 'In Person' ? `In person · ${record.venue || 'Venue TBC'}` : 'DialTM video room'}</p>
          <p className="text-sm text-neutral-500">{record.mode === 'In Person' ? 'Check in on the mobile app when you arrive.' : `dialtm.app/${record.id.toLowerCase()}`}</p>
        </div>
        {record.mode !== 'In Person' && record.status === 'Scheduled' && <Button leftIcon={ExternalLink} onClick={() => toast('Demo: the DialTM meeting would open here', 'info')}>Join meeting</Button>}
        {existing ? can('mom', 'view') && <Button variant="outline" leftIcon={ClipboardList} onClick={() => navigate(`/app/mom/${existing.id}`)}>View minutes</Button>
          : record.status === 'Completed' && can('mom', 'create') && <Button variant="dark" leftIcon={Sparkles} onClick={generate}>Generate AI minutes</Button>}
      </div>
    </Card>
  )
}

/* ---------------- Minutes of meeting ---------------- */
function MomMain({ record, can }) {
  const { toast } = useUI()
  const navigate = useNavigate()
  const items = record.actionItems || []
  const createTasks = async () => {
    for (const a of items) await api.create('tasks', { title: a.task, type: 'Follow-up', assignee: a.owner, priority: 'Medium', dueDate: a.due || toISODate(), status: 'To Do', description: `From minutes of “${record.meeting}” (${record.id}).`, checklist: [] })
    toast(`${items.length} task${items.length === 1 ? '' : 's'} created from action items`)
    navigate('/app/tasks')
  }
  return (
    <Card>
      <div className="mb-4 flex items-center gap-2 text-gold-800"><Sparkles className="size-4" /><span className="text-xs font-semibold uppercase tracking-[0.18em]">AI summary</span></div>
      <p className="leading-relaxed text-neutral-700">{record.summary}</p>
      {items.length > 0 && can('tasks', 'create') && <Button className="mt-5" variant="dark" leftIcon={ListPlus} onClick={createTasks}>Create {items.length} task{items.length === 1 ? '' : 's'} from action items</Button>}
    </Card>
  )
}

/* ---------------- Card scanner ---------------- */
function CardSide({ record, update, can }) {
  const { toast } = useUI()
  if (record.saveAs === 'Lead' || !can('clients', 'create')) return null
  const convert = async () => {
    await api.create('clients', { type: 'Lead', company: record.company, contact: record.name, designation: record.designation, phone: record.phone, email: record.email, stage: 'New', source: 'Card Scan', owner: record.scannedBy })
    await update({ saveAs: 'Lead' }, 'Converted to lead')
    toast(`Lead created for ${record.company}`)
  }
  return <Card title="Convert"><p className="mb-4 text-sm text-neutral-500">Turn this contact into a sales lead.</p><Button fullWidth onClick={convert}>Convert to lead</Button></Card>
}

/* ---------------- Maintenance tickets ---------------- */
const fmtAt = (v) => (v ? formatDateTime(v) : '')

/** Horizontal tracker: Raised → Approved → Assigned → In progress → Resolved → Verified → Certified. */
function WorkflowTracker({ record, config }) {
  const steps = config.workflow.tracker
  const rejected = record.status === 'Rejected', cancelled = record.status === 'Cancelled'
  let current = steps.reduce((i, st, idx) => (record[st.at] ? idx : i), 0)
  if (!['Closed'].includes(record.status) && !rejected) current = Math.min(current + 1, steps.length - 1)
  const items = steps.map((st, i) => {
    if (st.failed && record.status === st.failed.status) {
      return { title: st.failed.label, status: 'error', content: <span className="text-[11px]">{record[st.failed.by]}<br />{fmtAt(record[st.failed.at])}</span> }
    }
    const done = Boolean(record[st.at])
    const who = record[st.by]
    return {
      title: st.label,
      status: done ? 'finish' : i === current && !rejected && !cancelled ? 'process' : 'wait',
      content: done ? <span className="text-[11px] leading-tight">{who}<br />{fmtAt(record[st.at])}</span> : i === current && !rejected ? <span className="text-[11px] text-gold-700">{record.status}</span> : null,
    }
  })
  return (
    <Card title="Workflow" subtitle={rejected ? 'This ticket was rejected' : cancelled ? 'This ticket was cancelled' : record.status === 'Closed' ? 'Completed and certified' : `Current stage: ${record.status}`}
      action={record.reopenCount ? <Badge tone="red">Reopened ×{record.reopenCount}</Badge> : null}>
      <div className="overflow-x-auto pb-1"><Steps size="small" current={current} items={items} className="min-w-[760px]" /></div>
    </Card>
  )
}

function TicketMain({ record, config }) {
  const [certOpen, setCertOpen] = useState(false)
  const sla = slaInfo(record)
  const r = record.resolution
  const partsTotal = (r?.partsUsed || []).reduce((sum, p) => sum + (Number(p.cost) || 0), 0)
  return (
    <div className="space-y-4">
      <WorkflowTracker record={record} config={config} />

      {record.status === 'Rejected' && <Alert type="error" showIcon title={`Rejected by ${record.rejectedBy}: ${record.rejectReason}`} description={record.rejectNotes} />}
      {record.status === 'On Hold' && <Alert type="warning" showIcon title={`On hold: ${record.holdReason}`} description={record.holdNotes} />}
      {record.status === 'Reopened' && <Alert type="error" showIcon title="Verification failed: rework needed" description={record.lastFailNotes} />}
      {record.instructions && ['Assigned', 'In Progress'].includes(record.status) && <Alert type="info" showIcon title="Instructions from dispatcher" description={record.instructions} />}

      {record.dueBy && !['Rejected', 'Cancelled'].includes(record.status) && (
        <Card>
          <div className="flex flex-wrap items-center gap-4">
            <span className={`grid size-10 place-items-center rounded-xl ${sla.tone === 'red' ? 'bg-red-50 text-red-600' : 'bg-gold-50 text-gold-700'}`}><AlarmClock className="size-5" /></span>
            <div className="min-w-48 flex-1">
              <p className="text-sm font-semibold">SLA · {record.priority} priority</p>
              <p className="text-xs text-neutral-500">Due by {formatDateTime(record.dueBy)}</p>
              <Progress percent={sla.pct} showInfo={false} size="small" strokeColor={sla.tone === 'red' ? '#ef4444' : sla.tone === 'green' ? '#10b981' : '#d4af37'} className="!m-0 !mt-1.5" />
            </div>
            <Badge tone={sla.tone} dot>{sla.label}</Badge>
          </div>
        </Card>
      )}

      {r && (
        <Card title="Resolution report" subtitle={`By ${record.resolvedBy} · ${fmtAt(record.resolvedAt)}`} action={<Wrench className="size-4 text-gold-600" />}>
          <Descriptions size="small" column={{ xs: 1, md: 3 }} colon={false} layout="vertical"
            styles={{ label: { fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#a3a3a3' } }}
            items={[
              { key: 'rc', label: 'Root cause', children: r.rootCause },
              { key: 'ts', label: 'Time spent', children: `${r.timeSpent} h` },
              { key: 'pc', label: 'Parts cost', children: formatCurrency(partsTotal) },
              { key: 'wd', label: 'Work done', span: 'filled', children: <span className="whitespace-pre-line">{r.workDone}</span> },
            ]} />
          {r.partsUsed?.length > 0 && (
            <Table size="small" className="mt-3" pagination={false} rowKey={(p) => p.part} dataSource={r.partsUsed}
              columns={[{ title: 'Part', dataIndex: 'part' }, { title: 'Qty', dataIndex: 'qty', width: 70 }, { title: 'Cost', dataIndex: 'cost', width: 110, render: (v) => formatCurrency(v) }]} />
          )}
          {r.afterPhoto?.url && <img src={r.afterPhoto.url} alt="After repair" className="mt-3 h-36 rounded-xl object-cover" />}
        </Card>
      )}

      {record.verifiedAt && (
        <Card title="Verification" subtitle={`By ${record.verifiedBy} · ${fmtAt(record.verifiedAt)}`} action={<ShieldCheck className="size-4 text-emerald-600" />}>
          <div className="flex flex-wrap items-center gap-4">
            <Badge tone="green" dot>Passed</Badge>
            {record.rating ? <Rate disabled value={record.rating} className="!text-base" /> : null}
            <p className="text-sm text-neutral-600">{record.verificationNotes}</p>
          </div>
        </Card>
      )}

      {record.certificateNo && (
        <Card className="!bg-gradient-to-r !from-gold-50 !to-white">
          <div className="flex flex-wrap items-center gap-4">
            <span className="grid size-12 place-items-center rounded-2xl gold-gradient text-ink-900"><Award className="size-6" /></span>
            <div className="flex-1">
              <p className="font-semibold">Certificate of Completion</p>
              <p className="text-sm text-neutral-500"><span className="font-mono">{record.certificateNo}</span> · issued {fmtAt(record.certifiedAt)} by {record.certificate?.signatory || record.certifiedBy}</p>
            </div>
            <Button variant="dark" leftIcon={Award} onClick={() => setCertOpen(true)}>View certificate</Button>
          </div>
          <CertificateModal ticket={record} open={certOpen} onClose={() => setCertOpen(false)} />
        </Card>
      )}
    </div>
  )
}

function TicketSide({ record }) {
  const people = [
    ['Raised by', record.raisedBy, record.createdAt],
    ['Approved by', record.approvedBy, record.approvedAt],
    ['Technician', record.assignee, record.assignedAt],
    ['Verified by', record.verifiedBy, record.verifiedAt],
    ['Certified by', record.certifiedBy, record.certifiedAt],
  ].filter(([, n]) => n)
  return (
    <Card title="People">
      <ul className="space-y-3">
        {people.map(([role, name, at]) => (
          <li key={role} className="flex items-center gap-3">
            <Avatar name={name} size="sm" />
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{name}</p><p className="text-[11px] text-neutral-500">{role}{at ? ` · ${timeAgo(at)}` : ''}</p></div>
          </li>
        ))}
      </ul>
    </Card>
  )
}

export const DETAIL_EXTRAS = {
  tickets: { main: TicketMain, side: TicketSide },
  visitors: { main: VisitorMain },
  clients: { main: ClientMain, side: ClientSide },
  expenses: { main: ExpenseMain },
  tasks: { main: TaskMain },
  employees: { main: EmployeeMain, side: EmployeeSide },
  users: { main: UserMain, side: UserSide },
  campaigns: { main: CampaignMain },
  'beat-planning': { main: BeatMain },
  meetings: { main: MeetingMain },
  mom: { main: MomMain },
  'card-scanner': { side: CardSide },
}
