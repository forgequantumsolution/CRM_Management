import { Result } from 'antd'
import { ShieldAlert } from 'lucide-react'
import { useAccess } from '../../context/AuthContext'
import Button from '../ui/Button'

/** Renders children only when the user has the permission. <Can module="expenses" action="approve">…</Can> */
export function Can({ module, action = 'view', fallback = null, children }) {
  const { can } = useAccess()
  return can(module, action) ? children : fallback
}

/** 403 page used by route guards. */
export function Forbidden({ message }) {
  const { user } = useAccess()
  return (
    <Result status="403" icon={<ShieldAlert className="mx-auto size-16 text-gold-500" />} title="Access denied"
      subTitle={message || `Your role (${user?.role}) doesn’t have access to this page. Ask an administrator if you need it.`}
      extra={<Button to="/app" variant="dark">Back to my home</Button>} />
  )
}

/** Route guard: <RequireAccess module="reports"><Reports /></RequireAccess> */
export function RequireAccess({ module, action = 'view', children }) {
  const { can } = useAccess()
  return can(module, action) ? children : <Forbidden />
}
