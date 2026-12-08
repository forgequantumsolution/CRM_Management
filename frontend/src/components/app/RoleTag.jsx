import { Tag } from 'antd'
import { ShieldCheck } from 'lucide-react'
import { api } from '../../services/api'

/** Role badge in the role's colour. Pass roleId or name. */
export default function RoleTag({ roleId, name }) {
  const role = roleId ? api.roleById(roleId) : api.roleByName(name)
  if (!role) return <span className="text-neutral-400">—</span>
  return (
    <Tag color={role.color} variant="solid" className="!m-0 !inline-flex !items-center !gap-1 !rounded-full !px-2.5 !font-medium">
      <ShieldCheck className="size-3" />{role.name}
    </Tag>
  )
}
