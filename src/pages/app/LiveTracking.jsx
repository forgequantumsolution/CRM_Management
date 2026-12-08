import { useEffect, useMemo, useRef, useState } from 'react'
import { Alert, Button, Descriptions, Empty, Progress, Segmented, Select, Spin, Tag, Tooltip } from 'antd'
import { BatteryMedium, Crosshair, ExternalLink, Gauge, Maximize2, Navigation, Phone, Radio, Route as RouteIcon, X } from 'lucide-react'
import { LiveMap } from '../../components/map'
import { DEFAULT_TILE, STATUS_COLORS, TILE_STYLES } from '../../components/map/tiles'
import { Avatar, Button as BrandButton, Card, PageHeader, StatusBadge, Tabs } from '../../components/ui'
import { useUI } from '../../context/UIContext'
import { useResource } from '../../hooks/useResource'
import { formatDateTime, formatTime, timeAgo } from '../../lib/format'
import { googleMapsUrl, pathKm } from '../../lib/geo'
import { api } from '../../services/api'

// Ping interval comes from Settings › Live tracking (seconds).
const liveInterval = () => Math.max(5, Number(api.settingsSync().trackingInterval) || 8) * 1000

export default function LiveTracking() {
  const { toast } = useUI()
  const { rows: employees, loading } = useResource('employees')
  const [filter, setFilter] = useState('all')
  const [tile, setTile] = useState(DEFAULT_TILE)
  const [selectedId, setSelectedId] = useState(null)
  const [location, setLocation] = useState(null)
  const [fetching, setFetching] = useState(false)
  const [focus, setFocus] = useState(null)
  const [fitKey, setFitKey] = useState(0)
  const [positions, setPositions] = useState({}) // live overrides: id -> { lat, lng }
  const [, setNow] = useState(Date.now())
  const reqRef = useRef(0)
  const LIVE_INTERVAL = liveInterval()

  const team = useMemo(() => employees.map((e) => ({ ...e, status: e.liveStatus || 'Offline', ...positions[e.id] })), [employees, positions])
  const visible = filter === 'all' ? team : team.filter((e) => e.status === filter)
  const selected = team.find((e) => e.id === selectedId)

  // Fit the map to everyone once data arrives.
  useEffect(() => { if (!loading) setFitKey((k) => k + 1) }, [loading])

  // Simulated live GPS: agents on field drift along the road every few seconds; the selected agent's trail grows.
  useEffect(() => {
    const t = setInterval(() => {
      setPositions((prev) => {
        const next = { ...prev }
        for (const e of employees) {
          if (e.liveStatus !== 'On Field') continue
          const cur = prev[e.id] || { lat: e.lat, lng: e.lng }
          next[e.id] = { lat: +(cur.lat + (Math.random() - 0.4) * 0.0012).toFixed(5), lng: +(cur.lng + (Math.random() - 0.4) * 0.0012).toFixed(5) }
        }
        return next
      })
      setNow(Date.now())
    }, LIVE_INTERVAL)
    return () => clearInterval(t)
  }, [employees, LIVE_INTERVAL])

  // Extend the selected agent's trail with each new ping.
  useEffect(() => {
    if (!location || location.offline || !selected || selected.status !== 'On Field') return
    const last = location.trail.at(-1)
    if (last && (last.lat !== selected.lat || last.lng !== selected.lng)) {
      setLocation((l) => ({ ...l, lat: selected.lat, lng: selected.lng, updatedAt: new Date().toISOString(), trail: [...l.trail, { lat: selected.lat, lng: selected.lng, at: new Date().toISOString() }] }))
    }
  }, [selected?.lat, selected?.lng]) // eslint-disable-line react-hooks/exhaustive-deps

  /** Fetch the latest fix + today's trail for an employee and fly the map to them. */
  const locate = async (id) => {
    if (!id) { clear(); return }
    const req = ++reqRef.current
    setSelectedId(id); setFetching(true)
    try {
      const loc = await api.getLocation(id)
      if (req !== reqRef.current) return
      const live = positions[id] || {}
      const merged = { ...loc, ...live, trail: live.lat && loc.trail.length ? [...loc.trail, { ...live, at: new Date().toISOString() }] : loc.trail }
      setLocation(merged)
      setFocus({ lat: merged.lat, lng: merged.lng, zoom: loc.offline ? 13 : 14, t: Date.now() })
    } catch (e) {
      toast(e.message, 'error')
    } finally {
      if (req === reqRef.current) setFetching(false)
    }
  }
  const clear = () => { reqRef.current++; setSelectedId(null); setLocation(null); setFocus(null); setFitKey((k) => k + 1) }

  const statusTabs = [{ value: 'all', label: 'All', count: team.length },
    ...['On Field', 'In Meeting', 'Idle', 'Offline'].map((s) => ({ value: s, label: s, count: team.filter((e) => e.status === s).length }))]

  const distance = location?.trail?.length ? pathKm(location.trail) : 0

  return (
    <>
      <PageHeader title="Real-time Location Tracking" subtitle="Select an employee to fetch their live location and today’s route."
        actions={<Tag color="success" className="!m-0 !flex !items-center !gap-1.5 !rounded-full !px-3 !py-1"><Radio className="size-3.5 animate-pulse" />Live · updates every {LIVE_INTERVAL / 1000}s</Tag>} />

      <Card className="mb-4" bodyClassName="!p-4">
        <div className="flex flex-wrap items-center gap-3">
          <Select
            showSearch={{ optionFilterProp: 'search' }} allowClear size="large" placeholder="Select employee to locate…" className="employee-picker min-w-72 flex-1 sm:max-w-md"
            value={selectedId} onChange={locate} loading={fetching}
            suffix={<Crosshair className="size-4 text-gold-600" />}
            options={team.map((e) => ({
              value: e.id, search: `${e.name} ${e.region} ${e.role}`,
              label: (
                <span className="flex items-center gap-2.5">
                  <span className="size-2 shrink-0 rounded-full" style={{ background: STATUS_COLORS[e.status] }} />
                  <span className="font-medium">{e.name}</span><span className="truncate text-xs text-neutral-400">{e.role} · {e.region}</span>
                </span>
              ),
            }))} />
          <Tabs tabs={statusTabs} value={filter} onChange={setFilter} />
        </div>
      </Card>

      <div className="grid gap-4 xl:grid-cols-[1fr_380px]">
        <Card padding={false} className="relative overflow-hidden">
          <LiveMap height={600} tile={tile} markers={visible} selectedId={selectedId} onSelect={locate}
            trail={location?.trail} accuracy={location?.accuracy} focus={focus} fitKey={fitKey} />
          <div className="absolute right-3 top-3 z-[400] flex items-center gap-2">
            <Segmented size="small" value={tile} onChange={setTile} className="!shadow-lg" options={Object.entries(TILE_STYLES).map(([k, v]) => ({ value: k, label: v.label }))} />
            <Tooltip title="Show everyone" placement="left"><Button size="small" icon={<Maximize2 className="size-3.5" />} onClick={clear} aria-label="Fit all" className="!shadow-lg" /></Tooltip>
          </div>
          {fetching && (
            <div className="absolute inset-0 z-[500] grid place-items-center bg-white/40 backdrop-blur-[1px]">
              <Spin size="large" description={`Fetching ${selected?.name.split(' ')[0] || ''}’s location…`} />
            </div>
          )}
          <div className="pointer-events-none absolute bottom-3 left-3 z-[400] flex flex-wrap gap-2">
            {Object.entries(STATUS_COLORS).map(([s, c]) => (
              <span key={s} className="flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium shadow"><span className="size-2 rounded-full" style={{ background: c }} />{s}</span>
            ))}
          </div>
        </Card>

        <div className="space-y-4">
          {selected && location ? (
            <Card title={
              <span className="flex items-center gap-3">
                <Avatar name={selected.name} />
                <span><span className="block">{selected.name}</span><span className="block text-xs font-normal text-neutral-500">{selected.role}</span></span>
              </span>}
              action={<Button type="text" icon={<X className="size-4" />} onClick={clear} aria-label="Close" />}>
              {location.offline && <Alert className="!mb-4" type="warning" showIcon title="Device offline" description={`Last known location from ${timeAgo(location.updatedAt)}.`} />}
              <div className="mb-4 flex items-center justify-between">
                <StatusBadge value={selected.status} dot />
                <span className="text-xs text-neutral-500">Updated {timeAgo(location.updatedAt)}</span>
              </div>
              <div className="mb-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-neutral-50 p-3"><RouteIcon className="mx-auto mb-1 size-4 text-gold-600" /><p className="text-lg font-bold">{distance.toFixed(1)}</p><p className="text-[11px] text-neutral-500">km today</p></div>
                <div className="rounded-xl bg-neutral-50 p-3"><Gauge className="mx-auto mb-1 size-4 text-gold-600" /><p className="text-lg font-bold">{location.speed ?? 0}</p><p className="text-[11px] text-neutral-500">km/h</p></div>
                <div className="rounded-xl bg-neutral-50 p-3"><Navigation className="mx-auto mb-1 size-4 text-gold-600" /><p className="text-lg font-bold">{selected.visits || 0}</p><p className="text-[11px] text-neutral-500">visits</p></div>
              </div>
              <Descriptions column={1} size="small" colon={false} items={[
                { key: 'a', label: 'Area', children: location.area },
                { key: 'c', label: 'Coordinates', children: <span className="font-mono text-xs">{location.lat.toFixed(5)}, {location.lng.toFixed(5)}</span> },
                { key: 'acc', label: 'Accuracy', children: location.accuracy ? `±${location.accuracy} m` : '—' },
                { key: 'in', label: 'Checked in', children: selected.checkIn ? formatTime(selected.checkIn) : '—' },
                { key: 'pts', label: 'GPS points', children: location.trail.length },
                { key: 'b', label: 'Battery', children: <span className="flex w-full items-center gap-2"><BatteryMedium className="size-4 text-neutral-400" /><Progress percent={location.battery || 0} size="small" className="!m-0 flex-1" strokeColor={location.battery < 25 ? '#ef4444' : '#d4af37'} /></span> },
              ]} />
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Button icon={<Phone className="size-4" />} href={`tel:${selected.phone}`}>Call</Button>
                <Button icon={<ExternalLink className="size-4" />} href={googleMapsUrl(location)} target="_blank">Google Maps</Button>
                <BrandButton className="col-span-2" variant="dark" to={`/app/employees/${selected.id}`}>View profile</BrandButton>
              </div>
              {location.trail.length > 1 && (
                <p className="mt-4 text-xs text-neutral-500">Route since {formatDateTime(location.trail[0].at)} · {location.trail.length} pings</p>
              )}
            </Card>
          ) : (
            <Card>
              <Empty image={<Crosshair className="mx-auto size-10 text-gold-500" />} description={<span className="text-sm text-neutral-500">Select an employee above, or click a pin on the map, to fetch their live location and today’s route.</span>} />
            </Card>
          )}

          <Card padding={false} title={`Agents (${visible.length})`}>
            <ul className="max-h-[360px] divide-y divide-black/5 overflow-y-auto">
              {visible.map((e) => (
                <li key={e.id}>
                  <button type="button" onClick={() => locate(e.id)} className={`flex w-full items-center gap-3 px-5 py-3 text-left transition hover:bg-gold-50/60 ${selectedId === e.id ? 'bg-gold-50' : ''}`}>
                    <Avatar name={e.name} size="sm" />
                    <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{e.name}</p><p className="truncate text-xs text-neutral-500">{e.region}</p></div>
                    <span className="size-2.5 rounded-full" style={{ background: STATUS_COLORS[e.status] }} />
                  </button>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </>
  )
}
