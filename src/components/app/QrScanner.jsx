import { useEffect, useRef, useState } from 'react'
import jsQR from 'jsqr'
import { Camera, CameraOff } from 'lucide-react'
import { Button } from '../ui'

/** Camera QR scanner (getUserMedia + jsQR). Calls onScan(text) once per new code. */
export default function QrScanner({ onScan, paused = false }) {
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const lastRef = useRef({ text: '', at: 0 })
  const [state, setState] = useState('idle') // idle | starting | live | denied | unsupported

  useEffect(() => {
    if (state !== 'starting' && state !== 'live') return
    let stream, raf, alive = true
    const tick = () => {
      const v = videoRef.current, c = canvasRef.current
      if (v && c && v.readyState === v.HAVE_ENOUGH_DATA && !paused) {
        c.width = v.videoWidth; c.height = v.videoHeight
        const ctx = c.getContext('2d', { willReadFrequently: true })
        ctx.drawImage(v, 0, 0, c.width, c.height)
        const code = jsQR(ctx.getImageData(0, 0, c.width, c.height).data, c.width, c.height)
        const now = Date.now()
        if (code?.data && (code.data !== lastRef.current.text || now - lastRef.current.at > 4000)) {
          lastRef.current = { text: code.data, at: now }
          onScan(code.data)
        }
      }
      if (alive) raf = requestAnimationFrame(tick)
    }
    navigator.mediaDevices?.getUserMedia({ video: { facingMode: 'environment' } })
      .then((s) => { stream = s; if (!alive) return s.getTracks().forEach((t) => t.stop()); videoRef.current.srcObject = s; videoRef.current.play(); setState('live'); tick() })
      .catch(() => alive && setState('denied'))
    return () => { alive = false; cancelAnimationFrame(raf); stream?.getTracks().forEach((t) => t.stop()) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state === 'idle' || state === 'denied' ? state : 'run', paused])

  const start = () => (navigator.mediaDevices?.getUserMedia ? setState('starting') : setState('unsupported'))

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink-900">
      <video ref={videoRef} muted playsInline className={state === 'live' ? 'size-full object-cover' : 'hidden'} />
      <canvas ref={canvasRef} hidden />
      {state === 'live' && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="relative size-56 rounded-3xl border-2 border-gold-400/80 shadow-[0_0_0_9999px_rgba(0,0,0,0.45)]">
            <div className="absolute inset-x-4 top-1/2 h-0.5 animate-pulse bg-gold-400" />
          </div>
        </div>
      )}
      {state !== 'live' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center text-neutral-300">
          {state === 'denied' || state === 'unsupported' ? <CameraOff className="size-10 text-gold-500" /> : <Camera className="size-10 text-gold-500" />}
          <p className="max-w-xs text-sm">
            {state === 'denied' ? 'Camera access was blocked. Allow camera access, or enter the pass code manually.'
              : state === 'unsupported' ? 'This browser can’t open the camera. Enter the pass code manually.'
                : 'Point the camera at the visitor’s QR pass.'}
          </p>
          {state !== 'unsupported' && <Button onClick={start} loading={state === 'starting'}>{state === 'denied' ? 'Try again' : 'Start camera'}</Button>}
        </div>
      )}
    </div>
  )
}
