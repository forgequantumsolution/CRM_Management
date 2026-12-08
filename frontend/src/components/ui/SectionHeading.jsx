import { cn } from '../../lib/cn'

/** Marketing section heading: eyebrow + title + description. */
export default function SectionHeading({ eyebrow, title, description, align = 'center', dark = false, className }) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">{eyebrow}</p>}
      <h2 className={cn('mt-3 text-3xl font-bold tracking-tight sm:text-4xl', dark ? 'text-white' : 'text-ink-900')}>{title}</h2>
      {description && <p className={cn('mt-4 text-base leading-relaxed', dark ? 'text-neutral-400' : 'text-neutral-600')}>{description}</p>}
    </div>
  )
}
