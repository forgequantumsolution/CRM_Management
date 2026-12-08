/**
 * Declarative metrics engine: turns stat/chart configs into numbers from live records,
 * so module dashboards update as soon as records are created or edited.
 *
 * where: { field: value | [values] | { gte, lte, today: true } }
 * metric: 'count' | 'sum' | 'avg' | 'percent' (percent = count(where) / count(all))
 */
import { formatCompactCurrency, formatNumber, toISODate } from './format'

export function matches(row, where = {}) {
  return Object.entries(where).every(([k, cond]) => {
    const v = row[k]
    if (Array.isArray(cond)) return cond.includes(v)
    if (cond && typeof cond === 'object') {
      if (cond.today) return v === toISODate()
      if (cond.gte != null && !(v >= cond.gte)) return false
      if (cond.lte != null && !(v <= cond.lte)) return false
      if (cond.truthy != null) return Boolean(v) === cond.truthy
      return true
    }
    return v === cond
  })
}

const num = (v) => (Array.isArray(v) ? v.length : Number(v) || 0)

export function computeMetric(rows, { metric = 'count', key, where }) {
  const subset = rows.filter((r) => matches(r, where))
  switch (metric) {
    case 'sum': return subset.reduce((s, r) => s + num(r[key]), 0)
    case 'avg': return subset.length ? subset.reduce((s, r) => s + num(r[key]), 0) / subset.length : 0
    case 'percent': return rows.length ? Math.round((subset.length / rows.length) * 100) : 0
    default: return subset.length
  }
}

export function formatMetric(value, format) {
  if (format === 'currency') return formatCompactCurrency(value)
  if (format === 'percent') return `${Math.round(value)}%`
  if (format === 'decimal') return (Math.round(value * 10) / 10).toString()
  if (format === 'hours') return `${(Math.round(value * 10) / 10)} h`
  return formatNumber(Math.round(value))
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** Group rows for a chart -> [{ name, value }]. bucket: 'month' | 'weekday' for date keys. Array fields are exploded. */
export function groupRows(rows, { groupBy, metric = 'count', key, where, bucket, limit }) {
  const subset = rows.filter((r) => matches(r, where))
  const map = new Map()
  const label = (v) => {
    if (!v) return '—'
    if (bucket === 'month') { const d = new Date(v); return `${MONTHS[d.getMonth()]} ${String(d.getFullYear()).slice(2)}` }
    if (bucket === 'weekday') return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date(v).getDay()]
    return String(v)
  }
  const sorted = bucket ? [...subset].sort((a, b) => String(a[groupBy]).localeCompare(String(b[groupBy]))) : subset
  for (const r of sorted) {
    const keys = Array.isArray(r[groupBy]) ? r[groupBy] : [r[groupBy]]
    for (const g of keys) {
      const name = label(g)
      const cur = map.get(name) || { name, value: 0, n: 0 }
      cur.value += metric === 'count' ? 1 : num(r[key]); cur.n += 1
      map.set(name, cur)
    }
  }
  let out = [...map.values()].map((x) => ({ name: x.name, value: metric === 'avg' ? Math.round(x.value / x.n) : x.value }))
  if (!bucket) out.sort((a, b) => b.value - a.value)
  if (limit) out = out.slice(0, limit)
  return out
}
