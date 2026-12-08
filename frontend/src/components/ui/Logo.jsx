import { Link } from 'react-router-dom'
import { BRAND } from '../../data/brand'
import { cn } from '../../lib/cn'

export default function Logo({ dark = false, to = '/', collapsed = false, className }) {
  return (
    <Link to={to} className={cn('flex items-center gap-2 text-xl font-bold tracking-tight', className)}>
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-ink-900 ring-1 ring-gold-500/40">
        <span className="gold-text font-display text-lg">{BRAND.name[0]}</span>
      </span>
      {!collapsed && (
        <span className={dark ? 'text-white' : 'text-ink-900'}>{BRAND.name}<span className="gold-text">{BRAND.suffix}</span></span>
      )}
    </Link>
  )
}
