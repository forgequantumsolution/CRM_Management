/**
 * Map tile styles (no API key needed). Each style may add a `labels` overlay layer.
 * Esri basemaps and OpenStreetMap require attribution and have fair-use limits: for production traffic,
 * switch the URLs here to a keyed provider (Esri/ArcGIS key, Mapbox, MapTiler or Google). Nothing else changes.
 */
const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services'
const ESRI_ATTR = 'Tiles &copy; <a href="https://www.esri.com">Esri</a> — Esri, HERE, Garmin, OpenStreetMap contributors'

export const TILE_STYLES = {
  streets: { label: 'Streets', url: `${ESRI}/World_Street_Map/MapServer/tile/{z}/{y}/{x}`, attribution: ESRI_ATTR, maxZoom: 19 },
  osm: { label: 'OSM', url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors', maxZoom: 19 },
  dark: {
    label: 'Dark', url: `${ESRI}/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}`, attribution: ESRI_ATTR, maxZoom: 16,
    labels: `${ESRI}/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}`,
  },
  satellite: {
    label: 'Satellite', url: `${ESRI}/World_Imagery/MapServer/tile/{z}/{y}/{x}`, attribution: 'Tiles &copy; Esri — Source: Esri, Maxar, Earthstar Geographics', maxZoom: 19,
    labels: `${ESRI}/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}`,
  },
}

export const DEFAULT_TILE = 'streets'
export const STATUS_COLORS = { 'On Field': '#10b981', 'In Meeting': '#d4af37', Idle: '#a3a3a3', Offline: '#ef4444' }
