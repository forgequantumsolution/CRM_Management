import { Collapse } from 'antd'
import { ChevronDown } from 'lucide-react'

/** FAQ-style accordion on antd Collapse. items = [{ q, a }]. */
export default function Accordion({ items, defaultOpen = 0 }) {
  return (
    <Collapse accordion size="large" defaultActiveKey={[String(defaultOpen)]} expandIconPlacement="end" className="bg-white"
      expandIcon={({ isActive }) => <ChevronDown className={`size-5 text-gold-500 transition-transform ${isActive ? 'rotate-180' : ''}`} />}
      items={items.map((it, i) => ({ key: String(i), label: <span className="font-semibold">{it.q}</span>, children: <p className="text-sm leading-relaxed text-neutral-600">{it.a}</p> }))} />
  )
}
