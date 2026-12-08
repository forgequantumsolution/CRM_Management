import { Dropdown as AntDropdown } from 'antd'
import { MoreHorizontal } from 'lucide-react'

/** antd Dropdown menu. items: [{ label, icon, onClick, danger?, hidden?, divider? }] */
export default function Dropdown({ items, trigger, label = 'More actions', align = 'right' }) {
  const menuItems = items.filter((i) => !i.hidden).map((i, idx) => (i.divider ? { type: 'divider', key: `d${idx}` } : {
    key: i.label, label: i.label, danger: i.danger, icon: i.icon ? <i.icon className="size-4" /> : undefined,
    onClick: ({ domEvent }) => { domEvent.stopPropagation(); i.onClick() },
  }))
  return (
    <AntDropdown menu={{ items: menuItems }} trigger={['click']} placement={align === 'right' ? 'bottomRight' : 'bottomLeft'}>
      {trigger ? <button type="button" aria-label={label} onClick={(e) => e.stopPropagation()}>{trigger}</button> : (
        <button type="button" aria-label={label} onClick={(e) => e.stopPropagation()} className="rounded-lg p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-ink-900">
          <MoreHorizontal className="size-5" />
        </button>
      )}
    </AntDropdown>
  )
}
