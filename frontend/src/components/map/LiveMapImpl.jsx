import { useEffect, useMemo } from 'react'
import { Circle, CircleMarker, MapContainer, Marker, Polyline, Popup, TileLayer, Tooltip, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { initials } from '../../lib/format'
import { DEFAULT_TILE, STATUS_COLORS, TILE_STYLES } from './tiles'

/** Brand pin: initials in a coloured teardrop, gold ring when selected, pulse when live. */
const pinIcon = (name, color, selected, live) => L.divIcon({
  className: 'ffp-pin',
  iconSize: [40, 48], iconAnchor: [20, 46], popupAnchor: [0, -42], tooltipAnchor: [0, -40],
  html: `<div class="ffp-pin-wrap${selected ? ' is-selected' : ''}">
      ${live ? `<span class="ffp-pin-pulse" style="background:${color}"></span>` : ''}
      <div class="ffp-pin-body" style="background:${color}"><span>${initials(name)}</span></div>
    </div>`,
})

/** Moves the map when the target changes: fly to a point, or fit a set of points. */
function Viewport({ focus, fitPoints, fitKey }) {
  const map = useMap()
  useEffect(() => {
    if (focus) map.flyTo([focus.lat, focus.lng], focus.zoom || 15, { duration: 1.2 })
  }, [focus, map])
  useEffect(() => {
    if (!focus && fitPoints?.length) map.fitBounds(L.latLngBounds(fitPoints.map((p) => [p.lat, p.lng])), { padding: [48, 48], maxZoom: 13 })
  }, [fitKey]) // eslint-disable-line react-hooks/exhaustive-deps
  return null
}

/**
 * Interactive map for live tracking.
 * markers: [{ id, lat, lng, name, status, popup? }]  selectedId, onSelect(id)
 * trail: [{ lat, lng, at }] drawn as a gold route with start/end dots; accuracy: metres circle around the selected marker
 * focus: { lat, lng, zoom } to fly to; fitKey: change to re-fit all markers; tile: a key of TILE_STYLES
 */
export default function LiveMapImpl({ markers = [], selectedId, onSelect, trail = [], accuracy, focus, fitKey, tile = DEFAULT_TILE, height = 520, className }) {
  const style = TILE_STYLES[tile] || TILE_STYLES[DEFAULT_TILE]
  const center = useMemo(() => (markers[0] ? [markers[0].lat, markers[0].lng] : [19.076, 72.8777]), []) // eslint-disable-line react-hooks/exhaustive-deps
  const selected = markers.find((m) => m.id === selectedId)
  const path = trail.map((p) => [p.lat, p.lng])

  return (
    <MapContainer center={center} zoom={11} scrollWheelZoom className={className} style={{ height, width: '100%' }} zoomControl>
      <TileLayer key={tile} url={style.url} attribution={style.attribution} maxZoom={19} maxNativeZoom={style.maxZoom} />
      {style.labels && <TileLayer key={`${tile}-labels`} url={style.labels} maxZoom={19} maxNativeZoom={style.maxZoom} zIndex={2} />}
      <Viewport focus={focus} fitPoints={markers} fitKey={fitKey} />
      {path.length > 1 && <>
        <Polyline positions={path} pathOptions={{ color: '#0a0a0a', weight: 7, opacity: 0.25 }} />
        <Polyline positions={path} pathOptions={{ color: '#d4af37', weight: 4, opacity: 0.95, dashArray: '1 0' }} />
        <CircleMarker center={path[0]} radius={6} pathOptions={{ color: '#fff', weight: 2, fillColor: '#0a0a0a', fillOpacity: 1 }}>
          <Tooltip direction="top">Day start · {new Date(trail[0].at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</Tooltip>
        </CircleMarker>
        {trail.slice(1, -1).map((p, i) => (
          <CircleMarker key={i} center={[p.lat, p.lng]} radius={3} pathOptions={{ color: '#d4af37', weight: 1, fillColor: '#fff', fillOpacity: 1 }}>
            <Tooltip direction="top">{new Date(p.at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</Tooltip>
          </CircleMarker>
        ))}
      </>}
      {selected && accuracy && <Circle center={[selected.lat, selected.lng]} radius={accuracy * 6} pathOptions={{ color: '#d4af37', weight: 1, fillColor: '#d4af37', fillOpacity: 0.12 }} />}
      {markers.map((m) => (
        <Marker key={m.id} position={[m.lat, m.lng]} zIndexOffset={m.id === selectedId ? 1000 : 0}
          icon={pinIcon(m.name, STATUS_COLORS[m.status] || '#a3a3a3', m.id === selectedId, m.status === 'On Field')}
          eventHandlers={{ click: () => onSelect?.(m.id) }}>
          <Tooltip direction="top" offset={[0, -4]}>{m.name} · {m.status}</Tooltip>
          {m.popup && <Popup>{m.popup}</Popup>}
        </Marker>
      ))}
    </MapContainer>
  )
}
