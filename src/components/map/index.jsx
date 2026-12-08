import { lazy, Suspense } from 'react'
import { Skeleton } from 'antd'

// Leaflet is only downloaded on pages that actually render a map.
const LiveMapImpl = lazy(() => import('./LiveMapImpl'))
const MiniMapImpl = lazy(() => import('./MiniMapImpl'))

const Fallback = ({ height }) => <Skeleton.Node active className="!block !w-full" style={{ height, width: '100%' }}><span /></Skeleton.Node>

export function LiveMap(props) {
  return <Suspense fallback={<Fallback height={props.height || 520} />}><LiveMapImpl {...props} /></Suspense>
}

export function MiniMap(props) {
  return <Suspense fallback={<Fallback height={props.height || 180} />}><MiniMapImpl {...props} /></Suspense>
}
