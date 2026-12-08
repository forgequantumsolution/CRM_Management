/**
 * Service layer: the only module pages use to read and write data.
 * Today it is backed by the local store. To use a real backend, set VITE_API_URL and
 * replace each method body with an http() call (shapes are already REST-like).
 */
import { store } from './store'
import { MODULE_CONFIGS } from '../config/modules'
import { REGION_COORDS } from '../data/seed'
import { seeded } from '../lib/geo'
import { SUPER_ADMIN_ROLE } from '../config/access'
import { allowedOwners, can, inScope, isSuperAdmin, moduleOf, primaryOwnerKey, scopeRows } from '../lib/access'
import { matches } from '../lib/metrics'
import { slaInfo } from '../lib/workflow'
import { ForbiddenError, ValidationError } from './errors'
import { currentAccess, setSession } from './session'

const API_URL = import.meta.env.VITE_API_URL
const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms))
const clone = (x) => structuredClone(x)

export async function http(path, { method = 'GET', body, headers } = {}) {
  const token = localStorage.getItem('ffp_token')
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }), ...headers },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).message || res.statusText)
  return res.json()
}

/* ------------------------------------------------------------------ *
 * Access control. Every call is checked here, the way the backend would:
 * permission (module + action) and data scope (all / team / own).
 * ------------------------------------------------------------------ */
const ctx = () => currentAccess()
const actorName = () => ctx()?.user.name || 'System'

function assertCan(resource, action) {
  const c = ctx()
  if (!c) throw new ForbiddenError('Your session has expired. Please sign in again.')
  if (!can(c, moduleOf(resource), action)) {
    const label = MODULE_CONFIGS[moduleOf(resource)]?.entity?.toLowerCase() || moduleOf(resource)
    throw new ForbiddenError(`Your role (${c.role.name}) can’t ${action} ${label} records.`)
  }
  return c
}
function assertScope(c, resource, row) {
  if (!inScope(c, resource, row)) throw new ForbiddenError('This record is outside your data access scope.')
}

const AUDIT_ACTIONS = { create: 'create', update: 'update', remove: 'delete', approve: 'approve' }
function audit(action, module, recordId, detail, by = actorName()) {
  if (module === 'audit') return
  const rows = store.all('audit')
  const next = rows.reduce((m, r) => Math.max(m, Number(r.id.split('-')[1]) || 0), 1000) + 1
  const entry = { id: `AUD-${next}`, at: new Date().toISOString(), by, action, module, recordId: recordId || '', detail }
  store.set('audit', [entry, ...rows].slice(0, 500))
}

function nextId(resource, rows) {
  const prefix = MODULE_CONFIGS[resource]?.idPrefix || resource.slice(0, 3).toUpperCase()
  const max = rows.reduce((m, r) => Math.max(m, Number(String(r.id).split('-').pop()) || 0), 0)
  return `${prefix}-${max + 1}`
}

/** Apply a module's `computed` fields (e.g. expense total from line items). */
const withComputed = (resource, rec) => {
  const c = MODULE_CONFIGS[resource]?.computed
  return c ? { ...rec, ...Object.fromEntries(Object.entries(c).map(([k, fn]) => [k, fn(rec)])) } : rec
}

const log = (text) => ({ at: new Date().toISOString(), by: actorName(), text })

/** Read-time derived fields (a backend would join these). */
function decorate(resource, rows) {
  if (resource === 'users') {
    const roles = Object.fromEntries(store.all('roles').map((r) => [r.id, r.name]))
    return rows.map((u) => ({ ...u, roleName: roles[u.role] || '—' }))
  }
  if (resource === 'roles') {
    const users = store.all('users')
    return rows.map((r) => ({ ...r, userCount: users.filter((u) => u.role === r.id).length }))
  }
  if (resource === 'tickets') return rows.map((t) => ({ ...t, overdue: slaInfo(t).state === 'overdue' }))
  return rows
}

/** Business rules that the backend would enforce. */
function validateBusiness(resource, rec, existing) {
  if (resource === 'users') {
    const dup = store.all('users').find((u) => u.email?.toLowerCase() === rec.email?.toLowerCase() && u.id !== existing?.id)
    if (dup) throw new ValidationError(`${rec.email} is already used by ${dup.name}.`)
    const c = ctx()
    if (existing?.role === SUPER_ADMIN_ROLE && !isSuperAdmin(c)) throw new ForbiddenError('Only a Super Admin can change a Super Admin account.')
    if (rec.role === SUPER_ADMIN_ROLE && !isSuperAdmin(c)) throw new ForbiddenError('Only a Super Admin can grant the Super Admin role.')
    if (existing && existing.id === c?.user.id && rec.status === 'Suspended') throw new ValidationError('You can’t suspend your own account.')
  }
  if (resource === 'roles') {
    if (existing?.locked) throw new ForbiddenError('System role “Super Admin” can’t be modified.')
    const dup = store.all('roles').find((r) => r.name.trim().toLowerCase() === rec.name?.trim().toLowerCase() && r.id !== existing?.id)
    if (dup) throw new ValidationError(`A role named “${rec.name}” already exists.`)
  }
}

/** Scoped owner field: a non-"all" user may only create/assign records to people in their scope. */
function assertOwnerAllowed(c, resource, rec) {
  const key = primaryOwnerKey(resource)
  const owners = allowedOwners(c)
  if (!key || owners === null) return
  const v = rec[key]
  const vals = Array.isArray(v) ? v : [v]
  if (!vals.length || vals.every((x) => !x)) return
  if (!vals.some((x) => owners.includes(x))) throw new ForbiddenError(`You can only create ${MODULE_CONFIGS[resource]?.entity?.toLowerCase() || 'records'} for ${owners.length > 1 ? 'your team' : 'yourself'}.`)
}

export const api = {
  /* ---------- Auth ---------- */
  auth: {
    /** Demo auth: any password of 4+ characters for an existing, non-suspended account. */
    async login(email, password) {
      await delay(500)
      const user = store.all('users').find((u) => u.email.toLowerCase() === String(email).trim().toLowerCase())
      if (!user || !password || password.length < 4) throw new ValidationError('Invalid email or password.')
      if (user.status === 'Suspended') throw new ForbiddenError('This account is suspended. Contact your administrator.')
      const patch = { lastLogin: new Date().toISOString(), ...(user.status === 'Invited' && { status: 'Active' }) }
      store.set('users', store.all('users').map((u) => (u.id === user.id ? { ...u, ...patch } : u)))
      setSession({ userId: user.id, at: Date.now() })
      audit('login', 'auth', user.id, user.status === 'Invited' ? 'First sign-in (invite accepted)' : 'Signed in', user.name)
      return clone({ ...user, ...patch })
    },
    logout() {
      const c = ctx()
      if (c) audit('logout', 'auth', c.user.id, 'Signed out', c.user.name)
      setSession(null)
    },
  },

  /* ---------- Generic CRUD (permission + scope enforced) ---------- */
  async list(resource) {
    await delay()
    const c = assertCan(resource, 'view')
    return clone(decorate(resource, scopeRows(c, resource, store.all(resource))))
  },

  /** Synchronous scoped read for in-memory UI helpers (global search). Returns [] without permission. */
  listSync(resource) {
    const c = ctx()
    return c && can(c, moduleOf(resource), 'view') ? decorate(resource, scopeRows(c, resource, store.all(resource))) : []
  },

  async get(resource, id) {
    await delay(150)
    const c = assertCan(resource, 'view')
    const rec = store.all(resource).find((r) => r.id === id)
    if (!rec) throw new Error('Record not found')
    assertScope(c, resource, rec)
    return clone(decorate(resource, [rec])[0])
  },

  async create(resource, data) {
    await delay(400)
    const c = assertCan(resource, 'create')
    assertOwnerAllowed(c, resource, data)
    validateBusiness(resource, data)
    const rows = store.all(resource)
    const now = new Date().toISOString()
    const entity = MODULE_CONFIGS[resource]?.entity || 'Record'
    const wf = MODULE_CONFIGS[resource]?.workflow
    const rec = withComputed(resource, {
      ...data, id: data.id || nextId(resource, rows), createdAt: now, updatedAt: now,
      ...(wf && { [wf.statusKey || 'status']: wf.initial }),
      activity: [log(wf ? `${entity} raised · ${wf.initial}` : `${entity} created`)],
    })
    store.set(resource, [rec, ...rows])
    audit('create', moduleOf(resource), rec.id, `${entity} created`)
    return clone(rec)
  },

  /** opts.action: permission to check instead of 'edit' (e.g. 'approve' for approval actions). */
  async update(resource, id, patch, note, opts = {}) {
    await delay(300)
    const action = opts.action || 'edit'
    const c = assertCan(resource, action)
    const existing = store.all(resource).find((r) => r.id === id)
    if (!existing) throw new Error('Record not found')
    assertScope(c, resource, existing)
    const lock = MODULE_CONFIGS[resource]?.editableWhen
    if (lock && action === 'edit' && !isSuperAdmin(c) && !matches(existing, lock)) {
      throw new ForbiddenError(`This ${MODULE_CONFIGS[resource].entity.toLowerCase()} is ${existing.status} and can no longer be edited. Use the workflow actions instead.`)
    }
    validateBusiness(resource, { ...existing, ...patch }, existing)
    const changed = Object.keys(patch).filter((k) => JSON.stringify(existing[k]) !== JSON.stringify(patch[k]))
    const text = note || (patch.status && patch.status !== existing.status ? `Status changed to ${patch.status}` : changed.length ? `Updated ${changed.slice(0, 3).join(', ')}${changed.length > 3 ? '…' : ''}` : 'Saved')
    const updated = withComputed(resource, { ...existing, ...patch, updatedAt: new Date().toISOString(), activity: [log(text), ...(existing.activity || [])] })
    store.set(resource, store.all(resource).map((r) => (r.id === id ? updated : r)))
    audit(AUDIT_ACTIONS[action] || 'update', moduleOf(resource), id, text)
    return clone(updated)
  },

  async remove(resource, id) {
    await delay(250)
    const c = assertCan(resource, 'delete')
    const existing = store.all(resource).find((r) => r.id === id)
    if (!existing) return
    assertScope(c, resource, existing)
    if (resource === 'users' && existing.id === c.user.id) throw new ValidationError('You can’t delete your own account.')
    if (resource === 'users' && existing.role === SUPER_ADMIN_ROLE && !isSuperAdmin(c)) throw new ForbiddenError('Only a Super Admin can delete a Super Admin account.')
    if (resource === 'roles') {
      if (existing.locked) throw new ForbiddenError('System roles can’t be deleted.')
      const n = store.all('users').filter((u) => u.role === id).length
      if (n) throw new ValidationError(`${n} user${n > 1 ? 's are' : ' is'} still assigned to “${existing.name}”. Reassign them first.`)
    }
    store.set(resource, store.all(resource).filter((r) => r.id !== id))
    audit('delete', moduleOf(resource), id, `${MODULE_CONFIGS[resource]?.entity || 'Record'} deleted`)
  },

  /**
   * Run a workflow transition (approve, assign, resolve, verify, certify…).
   * Backend contract: POST /:resource/:id/transitions/:key  { values }
   * Enforces: current status allowed, permission, data scope, guard rules (e.g. no self-approval).
   */
  async transition(resource, id, key, values = {}) {
    await delay(350)
    const cfg = MODULE_CONFIGS[resource]
    const t = cfg?.workflow?.transitions.find((x) => x.key === key)
    if (!t) throw new ValidationError('Unknown workflow action.')
    const c = assertCan(resource, t.permission)
    const existing = store.all(resource).find((r) => r.id === id)
    if (!existing) throw new Error('Record not found')
    assertScope(c, resource, existing)
    const status = existing[cfg.workflow.statusKey || 'status']
    if (!t.from.includes(status)) throw new ValidationError(`“${t.label}” isn’t possible while the ${cfg.entity.toLowerCase()} is ${status}.`)
    const blocked = !isSuperAdmin(c) && t.guard?.(existing, c)
    if (blocked) throw new ForbiddenError(blocked)
    const patch = t.patch(values, existing, c)
    const text = t.note ? t.note(values, existing) : t.label
    const updated = { ...existing, ...patch, updatedAt: new Date().toISOString(), activity: [log(text), ...(existing.activity || [])] }
    store.set(resource, store.all(resource).map((r) => (r.id === id ? updated : r)))
    audit(t.auditAction ? t.auditAction(values) : key === 'approve' ? 'approve' : 'update', moduleOf(resource), id, text)
    return clone(decorate(resource, [updated])[0])
  },

  /* ---------- Special endpoints ---------- */
  /** Public kiosk self-registration: no session needed (rate-limited/captcha'd on a real backend). */
  async publicRegisterVisitor(data) {
    await delay(400)
    const rows = store.all('visitors')
    const now = new Date().toISOString()
    const rec = { ...data, id: nextId('visitors', rows), createdAt: now, updatedAt: now, activity: [{ at: now, by: 'Kiosk', text: 'Self-registered at kiosk' }] }
    store.set('visitors', [rec, ...rows])
    audit('create', 'visitors', rec.id, 'Self-registered at kiosk', 'Kiosk')
    return clone(rec)
  },

  /** Submitting a form response needs only View on Dynamic Forms. */
  async submitFormResponse(formId, values) {
    await delay(300)
    const c = assertCan('forms', 'view')
    const rows = store.all('form-responses')
    store.set('form-responses', [{ id: `FR-${rows.length + 1}`, formId, submittedBy: c.user.name, values, createdAt: new Date().toISOString() }, ...rows])
    store.set('forms', store.all('forms').map((f) => (f.id === formId ? { ...f, responses: (f.responses || 0) + 1 } : f)))
    audit('create', 'forms', formId, 'Form response submitted')
  },

  async getSettings() { await delay(150); assertCan('settings', 'view'); return clone(store.all('settings')[0]) },
  async saveSettings(values) {
    await delay(300)
    assertCan('settings', 'edit')
    const prev = store.all('settings')[0]
    const changed = Object.keys(values).filter((k) => JSON.stringify(prev[k]) !== JSON.stringify(values[k]))
    store.set('settings', [{ ...prev, ...values, id: 'org', updatedAt: new Date().toISOString() }])
    audit('update', 'settings', 'org', changed.length ? `Changed ${changed.slice(0, 4).join(', ')}${changed.length > 4 ? '…' : ''}` : 'Saved without changes')
  },
  /** Settings are readable by every signed-in user for behaviour (intervals, limits), not for the admin page. */
  settingsSync() { return store.all('settings')[0] || {} },

  /**
   * Option lists for select fields that point at another resource.
   * For a module's owner field, options are limited to the people inside the user's data scope.
   */
  options(source, { resource, field } = {}) {
    if (source === 'roles') return store.all('roles').filter((r) => isSuperAdmin(ctx()) || r.id !== SUPER_ADMIN_ROLE).map((r) => ({ value: r.id, label: r.name }))
    if (source === 'roleNames') return store.all('roles').map((r) => r.name)
    const map = { employees: ['employees', 'name'], clients: ['clients', 'company'], meetings: ['meetings', 'title'] }
    const [res, key] = map[source] || [source, 'name']
    let values = store.all(res).map((r) => r[key]).filter(Boolean)
    if (source === 'employees' && resource && primaryOwnerKey(resource) === field) {
      const owners = allowedOwners(ctx())
      if (owners !== null) values = values.filter((v) => owners.includes(v))
    }
    return values
  },
  roleById(id) { return store.all('roles').find((r) => r.id === id) || null },
  roleByName(name) { return store.all('roles').find((r) => r.name === name) || null },

  /** Display label for a stored option value (e.g. role id -> role name). */
  optionLabel(source, value) {
    if (source === 'roles') return store.all('roles').find((r) => r.id === value)?.name || value
    return value
  },

  /**
   * Latest GPS fix + today's trail for an employee.
   * Backend contract: GET /employees/:id/location -> { lat, lng, accuracy, speed, heading, battery, updatedAt, area, trail: [{ lat, lng, at }] }
   * Here it is simulated: a deterministic route from the territory base to the current position.
   */
  async getLocation(employeeId) {
    await delay(600)
    const c = assertCan('tracking', 'view')
    const e = store.all('employees').find((x) => x.id === employeeId)
    if (!e) throw new Error('Employee not found')
    assertScope(c, 'employees', e)
    if (e.liveStatus === 'Offline' || !e.trackingEnabled) {
      return { offline: true, lat: e.lat, lng: e.lng, area: REGION_COORDS[e.region]?.area || e.region, updatedAt: new Date(Date.now() - 14 * 3600e3).toISOString(), battery: e.battery, trail: [] }
    }
    const base = REGION_COORDS[e.region] || { lat: e.lat, lng: e.lng }
    const rand = seeded(Number(e.id.replace(/\D/g, '')) * 7919)
    // Day starts at an office/depot 2–4 km from the current position.
    const angle = rand() * Math.PI * 2, dist = 0.02 + rand() * 0.015
    const origin = { lat: +(e.lat + Math.sin(angle) * dist).toFixed(5), lng: +(e.lng + Math.cos(angle) * dist).toFixed(5) }
    // A few stops between origin and now, joined by L-shaped "city block" legs.
    const stops = [origin]
    for (let k = 1; k <= 3; k++) {
      const t = k / 4
      stops.push({ lat: origin.lat + (e.lat - origin.lat) * t + (rand() - 0.5) * 0.008, lng: origin.lng + (e.lng - origin.lng) * t + (rand() - 0.5) * 0.008 })
    }
    stops.push({ lat: e.lat, lng: e.lng })
    const pts = []
    stops.forEach((p, k) => {
      if (k === 0) { pts.push(p); return }
      const prev = stops[k - 1]
      const corner = k % 2 ? { lat: p.lat, lng: prev.lng } : { lat: prev.lat, lng: p.lng }
      for (const f of [0.5, 1]) pts.push({ lat: prev.lat + (corner.lat - prev.lat) * f, lng: prev.lng + (corner.lng - prev.lng) * f })
      for (const f of [0.5, 1]) pts.push({ lat: corner.lat + (p.lat - corner.lat) * f, lng: corner.lng + (p.lng - corner.lng) * f })
    })
    const start = new Date(); const [h, m] = (e.checkIn || '09:00').split(':').map(Number); start.setHours(h, m, 0, 0)
    const span = Math.max(30 * 60e3, Date.now() - start.getTime())
    const trail = pts.map((p, i) => ({ lat: +p.lat.toFixed(5), lng: +p.lng.toFixed(5), at: new Date(start.getTime() + (span * i) / (pts.length - 1)).toISOString() }))
    return {
      lat: e.lat, lng: e.lng, accuracy: 8 + Math.round(rand() * 20), speed: e.liveStatus === 'On Field' ? Math.round(rand() * 28) : 0,
      battery: e.battery, updatedAt: new Date(Date.now() - Math.round(rand() * 50) * 1000).toISOString(), area: base.area || e.region, trail, stops: stops.length - 2,
    }
  },

  findBy(resource, key, value) { return clone(store.all(resource).find((r) => String(r[key]).toUpperCase() === String(value).toUpperCase()) || null) },

  resetDemoData() { const s = currentAccess(); store.reset(); if (s) setSession({ userId: s.user.id, at: Date.now() }) },
}
