import { CircleMarker, MapContainer, TileLayer } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { DEFAULT_TILE, TILE_STYLES } from './tiles'

/** Small static-ish map for a single point (detail pages, form location fields). */
export default function MiniMapImpl({ lat, lng, height = 180, zoom = 15 }) {
  const s = TILE_STYLES[DEFAULT_TILE]
  return (
    <MapContainer key={`${lat},${lng}`} center={[lat, lng]} zoom={zoom} style={{ height, width: '100%' }} className="rounded-xl"
      scrollWheelZoom={false} dragging={false} doubleClickZoom={false} zoomControl={false} attributionControl={false}>
      <TileLayer url={s.url} />
      <CircleMarker center={[lat, lng]} radius={14} pathOptions={{ color: '#d4af37', weight: 1, fillColor: '#d4af37', fillOpacity: 0.2 }} />
      <CircleMarker center={[lat, lng]} radius={6} pathOptions={{ color: '#fff', weight: 2, fillColor: '#0a0a0a', fillOpacity: 1 }} />
    </MapContainer>
  )
}
