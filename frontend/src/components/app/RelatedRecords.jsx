import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Card, StatusBadge } from '../ui'
import { MODULE_CONFIGS } from '../../config/modules'
import { useResource } from '../../hooks/useResource'
import { formatDate } from '../../lib/format'

/** Records from another module linked to this one, e.g. visits where client === this company. */
export default function RelatedRecords({ resource, field, value, title, dateKey, limit = 5 }) {
  const { rows } = useResource(resource)
  const config = MODULE_CONFIGS[resource]
  const related = rows.filter((r) => r[field] === value)
  return (
    <Card title={`${title} (${related.length})`} action={related.length > limit && <Link to={`/app/${resource}`} className="link text-xs">View all</Link>}>
      {related.length === 0 ? <p className="text-sm text-neutral-500">None yet.</p> : (
        <ul className="-mx-2 divide-y divide-black/5">
          {related.slice(0, limit).map((r) => (
            <li key={r.id}>
              <Link to={`/app/${resource}/${r.id}`} className="flex items-center gap-3 rounded-lg px-2 py-2.5 hover:bg-gold-50/60">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{r[config.titleKey]}</p>
                  <p className="text-xs text-neutral-500">{r.id}{dateKey && r[dateKey] ? ` · ${formatDate(r[dateKey])}` : ''}</p>
                </div>
                {config.statusKey && r[config.statusKey] && <StatusBadge value={r[config.statusKey]} />}
                <ChevronRight className="size-4 text-neutral-300" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
