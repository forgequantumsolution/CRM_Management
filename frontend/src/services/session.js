/**
 * Current session + resolved access context. In production the backend derives this from the auth token;
 * here it is read from localStorage and the local store.
 */
import { store } from './store'

const KEY = 'ffp_session'

export const getSession = () => { try { return JSON.parse(localStorage.getItem(KEY)) } catch { return null } }
export const setSession = (s) => (s ? localStorage.setItem(KEY, JSON.stringify(s)) : localStorage.removeItem(KEY))

/** Build { user, role, employeeName, team } for a user id; null if the account can't be used. */
export function resolveAccess(userId) {
  if (!userId) return null
  const user = store.all('users').find((u) => u.id === userId)
  if (!user || user.status === 'Suspended') return null
  const role = store.all('roles').find((r) => r.id === user.role)
  if (!role) return null
  const employeeName = user.employee || null
  const team = employeeName ? store.all('employees').filter((e) => e.manager === employeeName).map((e) => e.name) : []
  return { user, role, employeeName, team }
}

export const currentAccess = () => resolveAccess(getSession()?.userId)
