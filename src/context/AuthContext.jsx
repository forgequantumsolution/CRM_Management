import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { can as canCheck, isSuperAdmin } from '../lib/access'
import { api } from '../services/api'
import { getSession, resolveAccess } from '../services/session'
import { store } from '../services/store'

/**
 * Auth + access context. The session stores only the user id; the user, role and permissions are
 * resolved live from the store, so role edits and suspensions take effect immediately.
 */
const AuthContext = createContext(null)

export const DEMO_PASSWORD = 'demo1234'
export const DEMO_CREDENTIALS = { email: 'admin@demo.com', password: DEMO_PASSWORD }

export function AuthProvider({ children }) {
  const [session, setSessionState] = useState(getSession)
  const [version, setVersion] = useState(0)

  useEffect(() => store.subscribe(() => setVersion((v) => v + 1)), [])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const access = useMemo(() => resolveAccess(session?.userId), [session, version])

  const login = useCallback(async (email, password) => {
    const user = await api.auth.login(email, password)
    setSessionState(getSession())
    return user
  }, [])

  const logout = useCallback(() => { api.auth.logout(); setSessionState(null) }, [])

  const value = useMemo(() => {
    const user = access ? {
      ...access.user, role: access.role.name, roleId: access.role.id, roleColor: access.role.color, scope: access.role.scope,
      employeeName: access.employeeName, team: access.team,
    } : null
    return {
      user, access, login, logout,
      can: (module, action = 'view') => canCheck(access, module, action),
      isSuperAdmin: isSuperAdmin(access),
    }
  }, [access, login, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext)
/** Shorthand for permission checks in components: const { can } = useAccess(); can('expenses', 'approve') */
// eslint-disable-next-line react-refresh/only-export-components
export const useAccess = () => { const { can, access, isSuperAdmin: sa, user } = useContext(AuthContext); return { can, access, isSuperAdmin: sa, user } }
