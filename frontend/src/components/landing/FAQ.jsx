import { Accordion, SectionHeading } from '../ui'
import { FAQS } from '../../data/landing'
import Section from './Section'

export default function FAQ() {
  return (
    <Section id="faq" className="bg-neutral-50">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <SectionHeading align="left" eyebrow="FAQ" title="Questions, answered" description="Can’t find what you’re looking for? Reach out and we’ll help." />
        <Accordion items={FAQS} />
      </div>
    </Section>
  )
}
