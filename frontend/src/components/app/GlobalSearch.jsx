import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AutoComplete } from 'antd'
import { Search } from 'lucide-react'
import { MODULE_CONFIGS } from '../../config/modules'
import { getModule } from '../../data/modules'
import { api } from '../../services/api'

/** Top-bar search across every module's records (antd AutoComplete). Press "/" to focus. */
export default function GlobalSearch() {
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const ref = useRef(null)

  useEffect(() => {
    const onKey = (e) => { if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) { e.preventDefault(); ref.current?.focus() } }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const options = useMemo(() => {
    const s = q.trim().toLowerCase()
    if (s.length < 2) return []
    const groups = []
    for (const [slug, cfg] of Object.entries(MODULE_CONFIGS)) {
      const mod = getModule(slug)
      const hits = api.listSync(slug).filter((r) => [r.id, r[cfg.titleKey], r[cfg.subtitleKey], r.phone, r.email, r.passCode].filter(Boolean).join(' ').toLowerCase().includes(s)).slice(0, 4)
      if (hits.length) {
        groups.push({
          label: <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">{mod?.short || slug}</span>,
          options: hits.map((r) => ({
            value: `/app/${slug}/${r.id}`,
            label: (
              <div className="flex items-center gap-3 py-0.5">
                {mod && <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-ink-900 text-gold-400"><mod.icon className="size-3.5" /></span>}
                <div className="min-w-0"><p className="truncate text-sm font-medium">{r[cfg.titleKey]}</p><p className="truncate text-xs text-neutral-500">{r.id}{r[cfg.subtitleKey] ? ` · ${r[cfg.subtitleKey]}` : ''}</p></div>
              </div>
            ),
          })),
        })
      }
    }
    return groups
  }, [q])

  return (
    <AutoComplete ref={ref} className="!hidden max-w-md flex-1 !rounded-full !bg-neutral-50 sm:!flex"
      value={q} options={options} onSearch={setQ} allowClear
      onSelect={(path) => { navigate(path); setQ(''); ref.current?.blur() }}
      placeholder="Search clients, visitors, tasks, IDs…  ( / )" prefix={<Search className="size-4 text-neutral-400" />}
      notFoundContent={q.trim().length >= 2 ? <span className="text-sm text-neutral-500">No results for “{q}”</span> : null}
      popupMatchSelectWidth={420} />
  )
}
