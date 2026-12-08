import { useRef } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Printer, Send } from 'lucide-react'
import { Avatar, Button } from '../ui'
import { BRAND } from '../../data/brand'
import { formatDate, formatTime } from '../../lib/format'

/** Printable visitor pass with a QR code that encodes the pass code (scanned at the front desk). */
export default function VisitorPass({ visitor, compact = false }) {
  const ref = useRef(null)

  const print = () => {
    const w = window.open('', '_blank', 'width=420,height=640')
    w.document.write(`<html><head><title>Visitor Pass ${visitor.passCode}</title><style>
      body{font-family:Inter,Arial,sans-serif;margin:0;display:flex;justify-content:center;padding:24px}
      .pass{width:320px;border:2px solid #d4af37;border-radius:20px;overflow:hidden;text-align:center}
      .top{background:#0a0a0a;color:#d4af37;padding:16px;font-weight:700;letter-spacing:.1em}
      .body{padding:20px} h2{margin:8px 0 4px} p{margin:2px 0;color:#555;font-size:13px} .code{font-family:monospace;font-size:18px;font-weight:700;margin-top:10px;color:#000}
    </style></head><body><div class="pass"><div class="top">${BRAND.name.toUpperCase()}${BRAND.suffix.toUpperCase()} · VISITOR</div><div class="body">
      ${ref.current.querySelector('svg').outerHTML}
      <h2>${visitor.name}</h2><p>${visitor.company || visitor.visitorType}</p><p>Host: ${visitor.host}</p>
      <p>${formatDate(visitor.visitDate)} · ${formatTime(visitor.expectedTime)}</p><div class="code">${visitor.passCode}</div>
    </div></div><script>window.onload=()=>{window.print()}</script></body></html>`)
    w.document.close()
  }

  const shareText = encodeURIComponent(`Hi ${visitor.name}, your visitor pass for ${formatDate(visitor.visitDate)} at ${formatTime(visitor.expectedTime)} is ${visitor.passCode}. Show this code or QR at reception. Host: ${visitor.host}.`)

  return (
    <div className="overflow-hidden rounded-3xl border-2 border-gold-400 bg-white shadow-[0_20px_45px_-20px_rgba(212,175,55,0.45)]">
      <div className="flex items-center justify-between bg-ink-900 px-5 py-3">
        <span className="text-xs font-bold tracking-[0.2em] text-gold-400">VISITOR PASS</span>
        <span className="font-mono text-xs text-neutral-400">{visitor.id}</span>
      </div>
      <div className={compact ? 'p-5 text-center' : 'grid items-center gap-4 p-6 sm:grid-cols-[auto_1fr]'}>
        <div ref={ref} className="mx-auto w-fit rounded-2xl border border-black/5 bg-white p-3">
          <QRCodeSVG value={visitor.passCode} size={compact ? 150 : 168} fgColor="#0a0a0a" level="M" />
        </div>
        <div className={compact ? 'mt-4' : ''}>
          <div className={`flex items-center gap-3 ${compact ? 'justify-center' : ''}`}>
            {!compact && <Avatar name={visitor.name} size="lg" src={visitor.photo?.url} />}
            <div>
              <p className="text-lg font-bold">{visitor.name}</p>
              <p className="text-sm text-neutral-500">{visitor.company || visitor.visitorType}</p>
            </div>
          </div>
          <dl className={`mt-4 grid grid-cols-2 gap-3 text-sm ${compact ? 'text-left' : ''}`}>
            <div><dt className="text-xs text-neutral-500">Host</dt><dd className="font-medium">{visitor.host}</dd></div>
            <div><dt className="text-xs text-neutral-500">When</dt><dd className="font-medium">{formatDate(visitor.visitDate, { day: '2-digit', month: 'short' })} · {formatTime(visitor.expectedTime)}</dd></div>
            <div className="col-span-2"><dt className="text-xs text-neutral-500">Pass code</dt><dd className="font-mono text-lg font-bold tracking-wider">{visitor.passCode}</dd></div>
          </dl>
          {!compact && (
            <div className="mt-5 flex flex-wrap gap-2">
              <Button size="sm" variant="dark" leftIcon={Printer} onClick={print}>Print pass</Button>
              <Button size="sm" variant="outline" leftIcon={Send} as="a" target="_blank" rel="noreferrer" href={`https://wa.me/${(visitor.phone || '').replace(/\D/g, '')}?text=${shareText}`}>Send on WhatsApp</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
