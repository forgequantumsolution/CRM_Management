import { useEffect, useState } from 'react'
import { api } from '../services/api'
import { store } from '../services/store'

/** Live list of a resource: re-renders whenever any record changes (create/update/delete). */
export function useResource(resource) {
  const [state, setState] = useState({ rows: [], loading: true, error: null })
  useEffect(() => {
    let alive = true
    const load = () => api.list(resource).then((rows) => alive && setState({ rows, loading: false, error: null })).catch((error) => alive && setState({ rows: [], loading: false, error }))
    load()
    const unsub = store.subscribe(load)
    return () => { alive = false; unsub() }
  }, [resource])
  return state
}

/** Live single record. */
export function useRecord(resource, id) {
  const [state, setState] = useState({ record: null, loading: true, error: null })
  useEffect(() => {
    if (!id) { setState({ record: null, loading: false, error: null }); return }
    let alive = true
    const load = () => api.get(resource, id).then((record) => alive && setState({ record, loading: false, error: null })).catch((error) => alive && setState({ record: null, loading: false, error }))
    load()
    const unsub = store.subscribe(load)
    return () => { alive = false; unsub() }
  }, [resource, id])
  return state
}
