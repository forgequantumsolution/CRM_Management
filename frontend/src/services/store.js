/**
 * Tiny client-side database persisted in localStorage, seeded with demo data.
 * Only services/api.js talks to it. Swap api.js to HTTP and this file can be deleted.
 */
import { SEED } from '../data/seed'

const KEY = 'ffp_db_v5' // bump when seed data shape changes
const listeners = new Set()

let db = load()

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    if (saved) return { ...structuredClone(SEED), ...saved }
  } catch { /* corrupted: reseed */ }
  return structuredClone(SEED)
}

function persist() {
  try { localStorage.setItem(KEY, JSON.stringify(db)) } catch (e) { console.warn('Local storage full; changes kept in memory only.', e) }
  listeners.forEach((fn) => fn())
}

export const store = {
  all: (resource) => db[resource] ?? [],
  set(resource, rows) { db = { ...db, [resource]: rows }; persist() },
  reset() { db = structuredClone(SEED); localStorage.removeItem(KEY); persist() },
  subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn) },
}
