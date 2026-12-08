export const formatCurrency = (n, currency = 'INR', locale = 'en-IN') =>
  n == null || n === '' ? '—' : new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 }).format(Number(n))

export const formatNumber = (n, locale = 'en-IN') => (n == null || n === '' ? '—' : new Intl.NumberFormat(locale).format(Number(n)))

/** Short Indian-style money: 125000 -> ₹1.3 L, 25000000 -> ₹2.5 Cr */
export const formatCompactCurrency = (n) => {
  const v = Number(n) || 0
  if (v >= 1e7) return `₹${(v / 1e7).toFixed(1)} Cr`
  if (v >= 1e5) return `₹${(v / 1e5).toFixed(1)} L`
  if (v >= 1e3) return `₹${(v / 1e3).toFixed(1)}K`
  return `₹${v}`
}

export const initials = (name = '') => String(name).split(' ').filter(Boolean).map((p) => p[0]).slice(0, 2).join('').toUpperCase()

const pad = (n) => String(n).padStart(2, '0')
export const toISODate = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const toTime = (d = new Date()) => `${pad(d.getHours())}:${pad(d.getMinutes())}`
export const daysFromToday = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return toISODate(d) }

export const formatDate = (v, opts = { day: '2-digit', month: 'short', year: 'numeric' }) => {
  if (!v) return '—'
  const d = new Date(v.length === 10 ? `${v}T00:00:00` : v)
  return Number.isNaN(d.getTime()) ? v : d.toLocaleDateString('en-IN', opts)
}

export const formatDateTime = (v) => {
  if (!v) return '—'
  const d = new Date(v)
  return Number.isNaN(d.getTime()) ? v : d.toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
}

/** "14:30" -> "02:30 PM" */
export const formatTime = (v) => {
  if (!v || !/^\d{2}:\d{2}/.test(v)) return v || '—'
  const [h, m] = v.split(':').map(Number)
  return `${pad(((h + 11) % 12) + 1)}:${pad(m)} ${h >= 12 ? 'PM' : 'AM'}`
}

export const timeAgo = (v) => {
  if (!v) return ''
  const s = Math.round((Date.now() - new Date(v).getTime()) / 1000)
  if (s < 60) return 'just now'
  if (s < 3600) return `${Math.floor(s / 60)} min ago`
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`
  if (s < 86400 * 7) return `${Math.floor(s / 86400)} d ago`
  return formatDate(v)
}

export const hoursBetween = (a, b) => {
  if (!a || !b) return 0
  const [h1, m1] = a.split(':').map(Number), [h2, m2] = b.split(':').map(Number)
  return Math.max(0, Math.round(((h2 * 60 + m2 - h1 * 60 - m1) / 60) * 10) / 10)
}

export const formatBytes = (b) => (b > 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1e3))} KB`)
