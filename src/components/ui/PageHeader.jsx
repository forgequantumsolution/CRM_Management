import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

/**
 * Compact page header: optional breadcrumb, title, subtitle and right-aligned actions.
 * breadcrumb: [{ label, to? }]
 */
export default function PageHeader({ title, subtitle, actions, breadcrumb, extra }) {
  return (
    <div className="mb-4">
      {breadcrumb?.length > 0 && (
        <nav className="mb-1.5 flex items-center gap-1 text-xs text-neutral-500" aria-label="Breadcrumb">
          {breadcrumb.map((b, i) => (
            <span key={i} className="flex items-center gap-1">
              {i > 0 && <ChevronRight className="size-3.5 text-neutral-300" />}
              {b.to ? <Link to={b.to} className="hover:text-ink-900">{b.label}</Link> : <span className="text-ink-900">{b.label}</span>}
            </span>
          ))}
        </nav>
      )}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <div className="min-w-0">
          <h1 className="text-xl font-bold leading-tight tracking-tight">{title}</h1>
          {subtitle && <div className="mt-0.5 text-[13px] text-neutral-500">{subtitle}</div>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
      {extra}
    </div>
  )
}
