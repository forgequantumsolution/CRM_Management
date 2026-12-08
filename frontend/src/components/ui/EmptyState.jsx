import { Empty } from 'antd'

export default function EmptyState({ title = 'Nothing here yet', message, action }) {
  return (
    <Empty className="py-10" image={Empty.PRESENTED_IMAGE_SIMPLE}
      description={<><p className="font-semibold text-ink-900">{title}</p>{message && <p className="mt-1 text-sm text-neutral-500">{message}</p>}</>}>
      {action}
    </Empty>
  )
}
