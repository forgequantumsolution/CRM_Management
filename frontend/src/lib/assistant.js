import { store } from '../services/store'
import { REVENUE_TREND, WEEKLY_ACTIVITY } from '../data/seed'
import { SIDEBAR_GROUPS, ADMIN_MODULES, getModule } from '../data/modules'
import { daysFromToday, formatCurrency, formatCompactCurrency, formatNumber } from './format'

/* ---------- helpers ---------- */

const rows = (k) => store.all(k) ?? []
const count = (list, pred = () => true) => list.filter(pred).length
const sum = (list, key) => list.reduce((s, r) => s + (Number(r[key]) || 0), 0)
const today = () => daysFromToday(0)
const plural = (n, one, many = `${one}s`) => `${formatNumber(n)} ${n === 1 ? one : many}`
const byCount = (list, key) => list.reduce((acc, r) => { const k = r[key] || '—'; acc[k] = (acc[k] || 0) + 1; return acc }, {})
const lines = (items) => items.map((i) => `• ${i}`).join('\n')
const topN = (obj, n = 3) => Object.entries(obj).sort((a, b) => b[1] - a[1]).slice(0, n)
const lakh = (n) => `₹${formatNumber(n)} L`

/* ---------- topics ---------- */

const HELP = 'I can answer from your live data. Try:\n' + lines([
  'Show all income',
  'Today’s visits',
  'Pending expenses',
  'Team status',
  'Client pipeline',
  'Open tickets and tasks',
  'Beats, campaigns and meetings',
  'Give me details of all pages',
])

function income() {
  const clients = rows('clients')
  const won = clients.filter((c) => c.stage === 'Won')
  const open = clients.filter((c) => c.stage !== 'Won' && c.stage !== 'Lost')
  const wonValue = sum(won, 'value')
  const openValue = sum(open, 'value')
  const weighted = open.reduce((s, c) => s + (Number(c.value) || 0) * (Number(c.probability) || 0) / 100, 0)
  const trend = REVENUE_TREND
  const last = trend[trend.length - 1]
  const first = trend[0]
  const growth = first.revenue ? Math.round(((last.revenue - first.revenue) / first.revenue) * 100) : 0
  const week = WEEKLY_ACTIVITY.reduce((s, d) => s + d.orders, 0)
  const weekVisits = WEEKLY_ACTIVITY.reduce((s, d) => s + d.visits, 0)
  return [
    `Closed income (won deals): ${formatCurrency(wonValue)} from ${plural(won.length, 'client')}.`,
    won.length ? lines(won.map((c) => `${c.company} — ${formatCurrency(c.value)}`)) : null,
    `Open pipeline: ${formatCurrency(openValue)} across ${plural(open.length, 'lead')}, about ${formatCurrency(Math.round(weighted))} weighted by probability.`,
    `Monthly revenue: ${trend.map((t) => `${t.month} ${lakh(t.revenue)}`).join(' · ')}. ${last.month} is ${growth}% above ${first.month}.`,
    `This week: ${formatNumber(week)} orders from ${formatNumber(weekVisits)} visits.`,
  ].filter(Boolean).join('\n\n')
}

function visits() {
  const all = rows('visits')
  const todays = all.filter((v) => v.visitDate === today())
  const byAgent = topN(byCount(todays, 'agent'))
  const orders = todays.filter((v) => v.outcome === 'Order Placed')
  const outcomes = topN(byCount(all, 'outcome'), 4)
  return [
    `Today: ${plural(todays.length, 'visit')}, ${plural(orders.length, 'order')} worth ${formatCurrency(sum(orders, 'orderValue'))}.`,
    byAgent.length ? `Most visits today:\n${lines(byAgent.map(([a, n]) => `${a} — ${n}`))}` : 'No visits logged today yet.',
    `All visits on record: ${formatNumber(all.length)}. Outcomes: ${outcomes.map(([o, n]) => `${o} (${n})`).join(', ')}.`,
  ].join('\n\n')
}

function expenses() {
  const all = rows('expenses')
  const pending = all.filter((e) => e.status === 'Pending')
  const approved = all.filter((e) => e.status === 'Approved')
  const rejected = all.filter((e) => e.status === 'Rejected')
  return [
    `Pending claims: ${plural(pending.length, 'claim')} worth ${formatCurrency(sum(pending, 'amount'))}.`,
    pending.length ? lines(pending.map((e) => `${e.employee} — ${formatCurrency(e.amount)} (${e.category})`)) : null,
    `Approved: ${plural(approved.length, 'claim')} worth ${formatCurrency(sum(approved, 'amount'))}. Rejected: ${formatNumber(rejected.length)}.`,
  ].filter(Boolean).join('\n\n')
}

function team() {
  const people = rows('employees')
  const status = byCount(people, 'liveStatus')
  const onField = people.filter((p) => p.liveStatus === 'On Field')
  const byRegion = topN(byCount(people, 'region'), 4)
  return [
    `Team: ${plural(people.length, 'person', 'people')}. Live status: ${Object.entries(status).map(([k, n]) => `${k} ${n}`).join(', ')}.`,
    onField.length ? `On field now: ${onField.map((p) => p.name).join(', ')}.` : null,
    `Largest regions: ${byRegion.map(([r, n]) => `${r} (${n})`).join(', ')}.`,
  ].filter(Boolean).join('\n\n')
}

function clients() {
  const all = rows('clients')
  const stages = ['New', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost']
  const by = byCount(all, 'stage')
  const hot = all.filter((c) => (c.tags || []).includes('Hot') && c.stage !== 'Won' && c.stage !== 'Lost')
  return [
    `Clients and leads: ${formatNumber(all.length)} in total.`,
    lines(stages.map((s) => `${s} — ${formatNumber(by[s] || 0)}`)),
    hot.length ? `Hot open leads: ${hot.map((c) => `${c.company} (${formatCurrency(c.value)})`).join(', ')}.` : null,
  ].filter(Boolean).join('\n\n')
}

function tickets() {
  const all = rows('tickets')
  const open = all.filter((t) => !['Closed', 'Resolved', 'Cancelled'].includes(t.status))
  const by = byCount(open, 'status')
  return [
    `Maintenance tickets: ${formatNumber(all.length)} total, ${formatNumber(open.length)} still open.`,
    Object.keys(by).length ? lines(Object.entries(by).map(([s, n]) => `${s} — ${n}`)) : null,
    open.filter((t) => t.priority === 'High').length ? `High priority open: ${open.filter((t) => t.priority === 'High').map((t) => t.title).join('; ')}.` : null,
  ].filter(Boolean).join('\n\n')
}

function tasks() {
  const all = rows('tasks')
  const by = byCount(all, 'status')
  const dueToday = all.filter((t) => t.dueDate === today() && t.status !== 'Done')
  return [
    `Tasks and jobs: ${formatNumber(all.length)} total.`,
    lines(Object.entries(by).map(([s, n]) => `${s} — ${n}`)),
    dueToday.length ? `Due today: ${dueToday.map((t) => `${t.title} (${t.assignee})`).join('; ')}.` : 'Nothing due today.',
  ].join('\n\n')
}

function beats() {
  const all = rows('beat-planning')
  const active = all.filter((b) => b.status === 'Active')
  return [
    `Beats: ${formatNumber(all.length)} planned. Active ${active.length}, paused ${count(all, (b) => b.status === 'Paused')}, completed ${count(all, (b) => b.status === 'Completed')}.`,
    lines(all.map((b) => `${b.name} — ${b.agent}, ${b.status}, ${b.covered} outlets covered`)),
  ].join('\n\n')
}

function campaigns() {
  const all = rows('campaigns')
  const active = all.filter((c) => c.status === 'Active')
  return [
    `Campaigns: ${plural(all.length, 'campaign')}, ${active.length} active.`,
    lines(all.map((c) => `${c.name} — ${c.status}, budget ${formatCompactCurrency(c.budget)}, ${formatNumber(c.conversions)} conversions`)),
  ].join('\n\n')
}

function meetings() {
  const all = rows('meetings')
  const upcoming = all.filter((m) => m.status === 'Scheduled')
  const minutes = rows('mom')
  return [
    `Meetings: ${formatNumber(all.length)} total, ${upcoming.length} scheduled.`,
    upcoming.length ? lines(upcoming.map((m) => `${m.title} — ${m.time}, ${m.durationMin} min`)) : null,
    `Minutes of meeting generated: ${formatNumber(minutes.length)}.`,
  ].filter(Boolean).join('\n\n')
}

function visitors() {
  const all = rows('visitors')
  const by = byCount(all, 'status')
  return [
    `Visitors: ${formatNumber(all.length)} passes on record.`,
    lines(Object.entries(by).map(([s, n]) => `${s} — ${n}`)),
  ].join('\n\n')
}

/* ---------- all pages ---------- */

// Pages that have no table of their own in the store.
const NO_TABLE = {
  dashboard: 'Headline KPIs, weekly activity and revenue trend',
  tracking: 'Live map of field staff locations',
  reports: 'Analytics and exportable reports',
  assistant: 'This assistant',
}

function allPages() {
  const groups = [...SIDEBAR_GROUPS.filter((g) => !g.admin)]
  const out = groups.map((g) => {
    const items = g.slugs.map((slug) => {
      const m = getModule(slug)
      const name = m?.short || slug
      if (NO_TABLE[slug]) return `${name} — ${NO_TABLE[slug]}`
      return `${name} — ${formatNumber(rows(slug).length)} records`
    })
    return `${g.label}\n${lines(items)}`
  })
  const admin = ADMIN_MODULES.map((m) => `${m.short} — ${formatNumber(rows(m.slug).length)} records`)
  out.push(`Administration\n${lines(admin)}`)
  return out.join('\n\n')
}

/* ---------- routing ---------- */

const GREETING = /^\s*(hi+|hii+|hello+|helo|hey+|namaste|hola|good (morning|afternoon|evening))\b/i

export function answer(question) {
  const q = question.trim().toLowerCase()
  if (!q) return 'Please type a question.'

  if (GREETING.test(q)) {
    const h = new Date().getHours()
    const part = h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening'
    return `Hello! Good ${part}. How can I help you today?\n\n${HELP}`
  }
  if (/\b(thanks|thank you|thx)\b/.test(q)) return 'You’re welcome! Anything else you want to check?'
  if (/\b(bye|goodbye|see you)\b/.test(q)) return 'Goodbye! Have a productive day.'
  if (/\b(help|what can you|what do you|options|commands)\b/.test(q)) return HELP
  if (/\b(all pages?|every page|details?|overview|everything|all modules?|summary of (the )?app|pages?)\b/.test(q)) return allPages()
  if (/\b(income|revenue|earnings?|money|collections?|won|sales?|orders?|turnover)\b/.test(q) && !/\b(clients?|leads?|pipeline)\b/.test(q)) return income()
  if (/\bvisits?\b/.test(q)) return visits()
  if (/\b(expenses?|claims?|reimburse\w*)\b/.test(q)) return expenses()
  if (/\b(team|employees?|staff|people|attendance|field|present|absent)\b/.test(q)) return team()
  if (/\b(clients?|leads?|customers?|deals?|stages?|prospects?|pipeline)\b/.test(q)) return clients()
  if (/\b(tickets?|maintenance|repairs?|breakdowns?)\b/.test(q)) return tickets()
  if (/\b(tasks?|jobs?|installations?|scheduling)\b/.test(q)) return tasks()
  if (/\b(beats?|routes?|outlets?)\b/.test(q)) return beats()
  if (/\b(campaigns?|schemes?|offers?|promotions?)\b/.test(q)) return campaigns()
  if (/\b(meetings?|minutes|mom|dialtm|stand-?up)\b/.test(q)) return meetings()
  if (/\b(visitors?|guests?|passes?|check-?ins?)\b/.test(q)) return visitors()
  if (/\b(cards?|scanner|scanned)\b/.test(q)) return `Business cards scanned and saved: ${formatNumber(rows('card-scanner').length)}.`
  if (/\b(knowledge|documents?|files?|brochures?)\b/.test(q)) return `Knowledge bank: ${plural(rows('knowledge').length, 'document')}.`
  if (/\bforms?\b/.test(q)) return `Dynamic forms: ${plural(rows('forms').length, 'form')}, with ${formatNumber(rows('form-responses').length)} responses.`

  return `I’m not sure about that yet. ${HELP}`
}
