import { Card, PageHeader } from '../../components/ui'
import AssistantChat from '../../components/app/AssistantChat'

// Full-page version of the assistant. The everyday entry point is the floating panel (bottom-left).
export default function Assistant() {
  return (
    <>
      <PageHeader title="24x7 AI Assistance" subtitle="Ask questions in plain language." />
      <Card padding={false} className="flex h-[calc(100vh-14rem)] min-h-[480px] flex-col overflow-hidden">
        <AssistantChat />
      </Card>
    </>
  )
}
