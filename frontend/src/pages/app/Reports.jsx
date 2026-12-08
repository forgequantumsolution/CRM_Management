import { useMemo, useState } from 'react'
import { Download, FileBarChart, Gauge, IndianRupee, ShoppingBag, Users } from 'lucide-react'
import { Button, Card, Chart, PageHeader, Select, StatGrid } from '../../components/ui'
import { MODULE_CONFIGS } from '../../config/modules'
import { useUI } from '../../context/UIContext'
import { useAccess } from '../../context/AuthContext'
import { getModule } from '../../data/modules'
import { useResource } from '../../hooks/useResource'
import { downloadCSV } from '../../lib/csv'
import { daysFromToday, formatCompactCurrency, formatCurrency } from '../../lib/format'
import { groupRows } from '../../lib/metrics'
import { api } from '../../services/api'

const RANGES = [{ value: '7', label: 'Last 7 days' }, { value: '30', label: 'Last 30 days' }, { value: '90', label: 'Last 90 days' }, { value: '3650', label: 'All time' }]

// Ready-made exports: any config-driven module can be downloaded as CSV.
const REPORTS = [
  { slug: 'visits', name: 'Visit Report', desc: 'All client visits with outcome and order value', dateKey: 'visitDate' },
  { slug: 'attendance', name: 'Attendance Register', desc: 'Daily punches, hours and leave', dateKey: 'date' },
  { slug: 'expenses', name: 'Expense Ledger', desc: 'Claims with category, amount and status', dateKey: 'date' },
  { slug: 'clients', name: 'Lead Pipeline', desc: 'Leads and customers with stage and value', dateKey: null },
  { slug: 'tasks', name: 'Task Completion', desc: 'Tasks by assignee, priority and status', dateKey: 'dueDate' },
  { slug: 'visitors', name: 'Visitor Log', desc: 'Visitor check-ins and check-outs', dateKey: 'visitDate' },
  { slug: 'beat-planning', name: 'Beat Coverage', desc: 'Planned vs covered outlets per beat', dateKey: null },
  { slug: 'campaigns', name: 'Campaign ROI', desc: 'Reach, conversions and budget', dateKey: 'startDate' },
]

/** Cross-module analytics with leaderboards and CSV exports. */
export default function Reports() {
  const { toast } = useUI()
  const { can } = useAccess()
  const [range, setRange] = useState('30')
  const { rows: visitsAll } = useResource('visits')
  const { rows: expensesAll } = useResource('expenses')
  const { rows: clients } = useResource('clients')
  const { rows: tasks } = useResource('tasks')
  const { rows: attendance } = useResource('attendance')

  const from = daysFromToday(-Number(range))
  const visits = useMemo(() => visitsAll.filter((v) => v.visitDate >= from), [visitsAll, from])
  const expenses = useMemo(() => expensesAll.filter((e) => e.date >= from), [expensesAll, from])

  const revenue = visits.reduce((s, v) => s + (Number(v.orderValue) || 0), 0)
  const won = clients.filter((c) => c.stage === 'Won').length
  const present = attendance.filter((a) => ['Present', 'Late', 'Half Day'].includes(a.status)).length
  const stats = [
    { label: 'Order Value', value: formatCompactCurrency(revenue), icon: IndianRupee },
    { label: 'Visits', value: visits.length, icon: ShoppingBag },
    { label: 'Attendance Rate', value: `${attendance.length ? Math.round((present / attendance.length) * 100) : 0}%`, icon: Users },
    { label: 'Task Completion', value: `${tasks.length ? Math.round((tasks.filter((t) => t.status === 'Done').length / tasks.length) * 100) : 0}%`, icon: Gauge },
  ]

  const leaderboard = useMemo(() => {
    const m = {}
    for (const v of visits) {
      m[v.agent] ??= { name: v.agent, visits: 0, orders: 0, value: 0 }
      m[v.agent].visits++
      if (['Order Placed', 'Closed Won'].includes(v.outcome)) { m[v.agent].orders++; m[v.agent].value += Number(v.orderValue) || 0 }
    }
    return Object.values(m).sort((a, b) => b.value - a.value || b.visits - a.visits)
  }, [visits])

  const funnel = ['New', 'Qualified', 'Proposal', 'Negotiation', 'Won'].map((s) => ({ name: s, value: clients.filter((c) => c.stage === s).length }))

  const exportReport = async (r) => {
    let rows = await api.list(r.slug)
    if (r.dateKey) rows = rows.filter((x) => (x[r.dateKey] || '') >= from)
    const cfg = MODULE_CONFIGS[r.slug]
    downloadCSV(`${r.slug}-report`, rows, [{ key: 'id', label: 'ID' }, ...cfg.form.sections.flatMap((s) => s.fields).filter((f) => !['file', 'ocr', 'location'].includes(f.type)).map((f) => ({ key: f.name, label: f.label }))])
    toast(`${r.name} downloaded (${rows.length} rows)`)
  }

  return (
    <>
      <PageHeader title="Analytics & Reports" subtitle={`Business performance across modules · ${won} deals won to date`}
        actions={<Select value={range} onChange={setRange} options={RANGES} className="w-44" />} />
      <StatGrid stats={stats} />

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2" title="Visits by day" subtitle="Field activity in the selected period">
          <Chart type="bar" data={groupRows(visits, { groupBy: 'visitDate', bucket: 'weekday' })} xKey="name" series={[{ key: 'value', label: 'Visits' }]} />
        </Card>
        <Card title="Lead funnel"><Chart type="bar" data={funnel} xKey="name" series={[{ key: 'value', label: 'Leads' }]} /></Card>
        <Card title="Visit outcomes"><Chart type="pie" data={groupRows(visits, { groupBy: 'outcome' })} xKey="name" series={[{ key: 'value', label: 'Visits' }]} /></Card>
        <Card title="Expense by category"><Chart type="pie" data={groupRows(expenses, { groupBy: 'category', metric: 'sum', key: 'amount' })} xKey="name" series={[{ key: 'value', label: '₹' }]} /></Card>
        <Card title="Spend trend"><Chart type="area" data={groupRows(expensesAll, { groupBy: 'date', bucket: 'month', metric: 'sum', key: 'amount' })} xKey="name" series={[{ key: 'value', label: 'Spend' }]} /></Card>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Card title="Sales leaderboard" subtitle="Ranked by order value">
          <table className="w-full text-sm">
            <thead className="text-left text-xs uppercase tracking-wider text-neutral-400"><tr><th className="pb-2">#</th><th className="pb-2">Agent</th><th className="pb-2 text-right">Visits</th><th className="pb-2 text-right">Orders</th><th className="pb-2 text-right">Value</th></tr></thead>
            <tbody className="divide-y divide-black/5">
              {leaderboard.map((l, i) => (
                <tr key={l.name}>
                  <td className="py-2.5"><span className={`grid size-6 place-items-center rounded-full text-xs font-bold ${i < 3 ? 'gold-gradient text-ink-900' : 'bg-neutral-100'}`}>{i + 1}</span></td>
                  <td className="py-2.5 font-medium">{l.name}</td><td className="py-2.5 text-right">{l.visits}</td><td className="py-2.5 text-right">{l.orders}</td>
                  <td className="py-2.5 text-right font-semibold">{formatCurrency(l.value)}</td>
                </tr>
              ))}
              {leaderboard.length === 0 && <tr><td colSpan={5} className="py-6 text-center text-neutral-500">No visits in this period.</td></tr>}
            </tbody>
          </table>
        </Card>
        <Card title="Report library" subtitle="Download as CSV (Excel-compatible) for the selected period">
          <ul className="-mx-2 divide-y divide-black/5">
            {REPORTS.filter((r) => can(r.slug)).map((r) => {
              const M = getModule(r.slug)
              return (
                <li key={r.slug} className="flex items-center gap-3 px-2 py-3">
                  <span className="grid size-9 place-items-center rounded-xl bg-ink-900 text-gold-400">{M ? <M.icon className="size-4" /> : <FileBarChart className="size-4" />}</span>
                  <div className="min-w-0 flex-1"><p className="text-sm font-medium">{r.name}</p><p className="truncate text-xs text-neutral-500">{r.desc}</p></div>
                  {can(r.slug, 'export') && can('reports', 'export') ? <Button size="sm" variant="ghost" leftIcon={Download} onClick={() => exportReport(r)}>CSV</Button> : <span className="text-xs text-neutral-400">No export access</span>}
                </li>
              )
            })}
          </ul>
        </Card>
      </div>
    </>
  )
}
