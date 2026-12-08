/** Geo helpers for tracking (pure functions, no map library dependency). */
const R = 6371 // km
const rad = (d) => (d * Math.PI) / 180

/** Great-circle distance in km between two { lat, lng } points. */
export function distanceKm(a, b) {
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng)
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

/** Total length of a path of { lat, lng } points, in km. */
export const pathKm = (pts = []) => pts.reduce((s, p, i) => (i ? s + distanceKm(pts[i - 1], p) : 0), 0)

/** Deterministic pseudo-random generator so demo trails look the same on every load. */
export function seeded(seed) {
  let s = seed % 2147483647 || 1
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

export const googleMapsUrl = ({ lat, lng }) => `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
