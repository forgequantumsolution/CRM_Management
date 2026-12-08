import { cn } from '../../lib/cn'

/** Standard landing-page section wrapper: consistent padding, max width and theme. */
export default function Section({ id, dark = false, className, children }) {
  return (
    <section id={id} className={cn('scroll-mt-20 py-24', dark ? 'bg-ink-900 text-white' : 'bg-white', className)}>
      <div className="mx-auto max-w-7xl px-6">{children}</div>
    </section>
  )
}
