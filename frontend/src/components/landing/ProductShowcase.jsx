import { useState } from 'react'
import { Check } from 'lucide-react'
import { SectionHeading, Tabs } from '../ui'
import { PRODUCT_TABS } from '../../data/landing'
import DashboardMockup from './DashboardMockup'
import Section from './Section'

export default function ProductShowcase() {
  const [tab, setTab] = useState(PRODUCT_TABS[0].value)
  const active = PRODUCT_TABS.find((t) => t.value === tab)
  return (
    <Section>
      <SectionHeading eyebrow="The product" title="One platform, built for every role" />
      <div className="mt-10 flex justify-center"><Tabs tabs={PRODUCT_TABS} value={tab} onChange={setTab} /></div>
      <div key={tab} className="mt-14 grid animate-fade-up items-center gap-14 lg:grid-cols-2">
        <div>
          <h3 className="text-3xl font-bold tracking-tight">{active.title}</h3>
          <ul className="mt-8 space-y-4">
            {active.points.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-gold-100 text-gold-700"><Check className="size-3.5" /></span>
                <span className="text-neutral-700">{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <DashboardMockup />
      </div>
    </Section>
  )
}
