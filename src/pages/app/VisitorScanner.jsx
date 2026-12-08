import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, Button as AntButton, Input, Tag } from 'antd'
import { ArrowLeft, KeyRound, LogIn, LogOut } from 'lucide-react'
import QrScanner from '../../components/app/QrScanner'
import { Avatar, Button, Card, PageHeader, StatusBadge } from '../../components/ui'
import { useUI } from '../../context/UIContext'
import { useResource } from '../../hooks/useResource'
import { formatDate, formatTime, timeAgo } from '../../lib/format'
import { api } from '../../services/api'

/** Front-desk console: scan a QR pass (or type the code) to check visitors in and out. */
export default function VisitorScanner() {
  const { toast } = useUI()
  const { rows } = useResource('visitors')
  const [code, setCode] = useState('')
  const [found, setFound] = useState(null)
  const [error, setError] = useState('')

  const lookup = (raw) => {
    const value = raw.trim().toUpperCase()
    const v = rows.find((r) => r.passCode?.toUpperCase() === value || r.id.toUpperCase() === value)
    setCode(value)
    if (!v) { setFound(null); setError(`No visitor found for “${value}”.`); return }
    setError(''); setFound(v)
  }

  const act = async (status) => {
    const patch = status === 'Checked In' ? { status, checkInAt: new Date().toISOString() } : { status, checkOutAt: new Date().toISOString() }
    const v = await api.update('visitors', found.id, patch, `${status} at front desk`, { action: 'approve' })
    setFound(v)
    toast(`${v.name} ${status.toLowerCase()}${status === 'Checked In' ? ` · ${v.host} has been notified` : ''}`)
  }

  const inside = rows.filter((r) => r.status === 'Checked In')

  return (
    <>
      <Link to="/app/visitors" className="mb-4 inline-flex items-center gap-1 text-sm text-neutral-500 hover:text-ink-900"><ArrowLeft className="size-4" />Visitors</Link>
      <PageHeader title="Front desk: scan QR pass" subtitle="Scan the visitor’s QR pass or type the code to check them in or out." />
      <div className="grid gap-4 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card padding={false} className="overflow-hidden p-3"><QrScanner onScan={lookup} /></Card>
            <Card>
              <form onSubmit={(e) => { e.preventDefault(); lookup(code) }} className="flex gap-2">
                <Input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="Pass code, e.g. VP-1A2B3" allowClear
                  prefix={<KeyRound className="size-4 text-neutral-400" />} className="!flex-1 !font-mono" />
                <Button type="submit" variant="dark">Find</Button>
              </form>
              {error && <Alert className="!mt-4" type="error" showIcon title={error} />}
              {!found && !error && (
                <div className="mt-5">
                  <p className="mb-2 text-xs font-medium uppercase tracking-wider text-neutral-400">Try a demo pass</p>
                  <div className="flex flex-wrap gap-2">
                    {rows.filter((r) => ['Expected', 'Checked In'].includes(r.status)).slice(0, 4).map((r) => (
                      <Tag.CheckableTag key={r.id} checked={false} onChange={() => lookup(r.passCode)} className="!rounded-full !border !border-gold-300 !px-3 !py-0.5 !font-mono !text-gold-800">{r.passCode}</Tag.CheckableTag>
                    ))}
                  </div>
                </div>
              )}
              {found && (
                <div className="mt-5 animate-fade-up rounded-2xl border border-gold-300 bg-gold-50/50 p-5">
                  <div className="flex items-center gap-3">
                    <Avatar name={found.name} src={found.photo?.url} size="lg" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">{found.name}</p>
                      <p className="truncate text-sm text-neutral-500">{found.company || found.visitorType} · meeting {found.host}</p>
                    </div>
                    <StatusBadge value={found.status} dot />
                  </div>
                  <p className="mt-3 text-sm text-neutral-600">{found.purpose} · {formatDate(found.visitDate)} at {formatTime(found.expectedTime)}</p>
                  {found.accessArea?.length > 0 && <p className="mt-1 text-xs text-neutral-500">Access: {found.accessArea.join(', ')}</p>}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {found.status === 'Expected' && <Button leftIcon={LogIn} onClick={() => act('Checked In')}>Check in</Button>}
                    {found.status === 'Checked In' && <Button variant="dark" leftIcon={LogOut} onClick={() => act('Checked Out')}>Check out</Button>}
                    {['Checked Out', 'Cancelled'].includes(found.status) && <p className="text-sm text-neutral-500">This pass is no longer valid ({found.status.toLowerCase()}).</p>}
                    <Button as={Link} to={`/app/visitors/${found.id}`} variant="ghost">Open record</Button>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </div>
        <Card title={`Inside now (${inside.length})`}>
          {inside.length === 0 ? <p className="text-sm text-neutral-500">No visitors inside.</p> : (
            <ul className="divide-y divide-black/5">
              {inside.map((v) => (
                <li key={v.id} className="flex items-center gap-3 py-3">
                  <Avatar name={v.name} size="sm" />
                  <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{v.name}</p><p className="text-xs text-neutral-500">with {v.host} · checked in {timeAgo(v.checkInAt)}</p></div>
                  <AntButton type="link" size="small" onClick={() => lookup(v.passCode)}>Select</AntButton>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  )
}
