import { lazy, Suspense } from 'react'

// Recharts is heavy, so it is loaded only when a chart is actually rendered.
const ChartImpl = lazy(() => import('./ChartImpl'))


/**
 * Declarative chart. type: 'bar' | 'line' | 'area' | 'pie'
 * xKey: category key; series: [{ key, label, color? }]
 */
export default function Chart(props) {
  const height = props.height ?? 260
  return (
    <Suspense fallback={<div style={{ height }} className="animate-pulse rounded-xl bg-neutral-100" />}>
      <ChartImpl {...props} />
    </Suspense>
  )
}
