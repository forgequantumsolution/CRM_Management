import { Segmented, Tabs as AntTabs } from 'antd'
import { cn } from '../../lib/cn'

/**
 * Controlled tabs. tabs = [{ value, label, count? }].
 * variant 'pill' -> antd Segmented, 'underline' -> antd Tabs, 'dark' -> Segmented on dark backgrounds.
 */
export default function Tabs({ tabs, value, onChange, variant = 'pill', className }) {
  const label = (t) => <span>{t.label}{t.count != null && <span className="ml-1.5 opacity-60">({t.count})</span>}</span>
  if (variant === 'underline') {
    return <AntTabs className={className} activeKey={value} onChange={onChange} items={tabs.map((t) => ({ key: t.value, label: label(t) }))} />
  }
  return (
    <Segmented className={cn('max-w-full overflow-x-auto', variant === 'dark' && '!bg-white/10', className)} value={value} onChange={onChange}
      options={tabs.map((t) => ({ value: t.value, label: <span className="px-2">{label(t)}</span> }))} />
  )
}
