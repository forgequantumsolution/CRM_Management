import { Avatar as AntAvatar } from 'antd'
import { initials } from '../../lib/format'

const SIZES = { sm: 28, md: 36, lg: 48 }

export default function Avatar({ name = '', src, size = 'md', className }) {
  return (
    <AntAvatar src={src} size={SIZES[size] || size} className={className}
      style={{ background: '#faf0cc', color: '#785a1c', fontWeight: 700, fontSize: SIZES[size] ? SIZES[size] * 0.34 : undefined, flexShrink: 0 }}>
      {initials(name)}
    </AntAvatar>
  )
}
