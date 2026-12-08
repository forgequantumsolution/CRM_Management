/**
 * Pure access-control helpers, shared by the service layer (enforcement) and the UI (show/hide).
 * ctx = { user, role, employeeName, team: string[] }  (see services/session.js)
 */
import { OWNER_KEYS, PERMISSION_MATRIX, RESOURCE_MODULE, SUPER_ADMIN_ROLE } from '../config/access'

export const moduleOf = (resource) => RESOURCE_MODULE[resource] || resource
export const isSuperAdmin = (ctx) => ctx?.role?.id === SUPER_ADMIN_ROLE

/** Can this context perform `action` on `module`? Unknown modules are denied. */
export function can(ctx, module, action = 'view') {
  if (!ctx?.role) return false
  if (isSuperAdmin(ctx)) return true
  const m = moduleOf(module)
  if (!PERMISSION_MATRIX[m]?.includes(action)) return false
  return Boolean(ctx.role.permissions?.[m]?.includes(action))
}

/** Employee names whose records this context may see for scoped resources (null = no restriction). */
export function allowedOwners(ctx) {
  if (!ctx?.role || isSuperAdmin(ctx) || ctx.role.scope === 'all') return null
  if (!ctx.employeeName) return []
  return ctx.role.scope === 'team' ? [ctx.employeeName, ...ctx.team] : [ctx.employeeName]
}

/** Owner key(s) of a resource as an array ([] if not scoped). */
export const ownerKeys = (resource) => { const k = OWNER_KEYS[moduleOf(resource)]; return k ? (Array.isArray(k) ? k : [k]) : [] }
/** The key used as "owner" when creating a record. */
export const primaryOwnerKey = (resource) => ownerKeys(resource)[0] || null

/** Is a single record within the data scope? (matches if ANY owner key matches) */
export function inScope(ctx, resource, row) {
  const keys = ownerKeys(resource)
  const owners = allowedOwners(ctx)
  if (!keys.length || owners === null) return true
  return keys.some((key) => {
    const v = row?.[key]
    return Array.isArray(v) ? v.some((x) => owners.includes(x)) : owners.includes(v)
  })
}

export const scopeRows = (ctx, resource, rows) => (allowedOwners(ctx) === null ? rows : rows.filter((r) => inScope(ctx, resource, r)))

export const SCOPE_LABEL = { all: 'All records', team: 'My team', own: 'Own records only' }
