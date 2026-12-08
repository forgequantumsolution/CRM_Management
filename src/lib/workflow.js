/**
 * Workflow engine helpers (pure). A module opts in with `workflow` in its config:
 *   { initial, statusKey, tracker: [...], transitions: [{ key, label, from, permission, guard?, form?, defaults?, patch, note }] }
 * The service layer (api.transition) enforces the same rules; the UI uses them to show/disable actions.
 */
import { can, isSuperAdmin } from './access'

/** Transitions that apply to the record's current status and that the user has permission for. */
export function transitionsFor(config, record, ctx, module) {
  const wf = config?.workflow
  if (!wf || !record) return []
  const status = record[wf.statusKey || 'status']
  return wf.transitions
    .filter((t) => t.from.includes(status) && can(ctx, module, t.permission))
    .map((t) => ({ ...t, blocked: (!isSuperAdmin(ctx) && t.guard?.(record, ctx)) || null }))
}

/** Does this record need an action from this user right now? */
export const awaitsAction = (config, record, ctx, module) => transitionsFor(config, record, ctx, module).some((t) => !t.blocked && !t.secondary)

/* ---------------- SLA ---------------- */
export const SLA_HOURS = { Critical: 4, High: 24, Medium: 72, Low: 168 }
export const slaDueFrom = (priority, from = new Date()) => new Date(new Date(from).getTime() + (SLA_HOURS[priority] || 72) * 3600e3).toISOString()

const human = (ms) => {
  const h = Math.abs(ms) / 3600e3
  if (h < 1) return `${Math.max(1, Math.round(h * 60))}m`
  if (h < 48) return `${Math.round(h)}h`
  return `${Math.round(h / 24)}d`
}

/** SLA state of a ticket: { state, label, tone, pct } */
export function slaInfo(r, now = Date.now()) {
  if (!r?.dueBy || ['Rejected', 'Cancelled'].includes(r.status)) return { state: 'none', label: '—', tone: 'gray', pct: 0 }
  const due = new Date(r.dueBy).getTime()
  const start = new Date(r.approvedAt || r.createdAt).getTime()
  const done = r.resolvedAt && ['Resolved', 'Verified', 'Closed'].includes(r.status) ? new Date(r.resolvedAt).getTime() : null
  if (done) return done <= due ? { state: 'met', label: 'SLA met', tone: 'green', pct: 100 } : { state: 'breached', label: `Breached by ${human(done - due)}`, tone: 'red', pct: 100 }
  const left = due - now
  const pct = Math.min(100, Math.max(0, Math.round(((now - start) / Math.max(1, due - start)) * 100)))
  if (left < 0) return { state: 'overdue', label: `Overdue ${human(left)}`, tone: 'red', pct: 100 }
  if (left < 0.25 * (due - start) || left < 4 * 3600e3) return { state: 'soon', label: `Due in ${human(left)}`, tone: 'gold', pct }
  return { state: 'ok', label: `Due in ${human(left)}`, tone: 'blue', pct }
}
