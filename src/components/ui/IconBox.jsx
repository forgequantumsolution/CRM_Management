import { cn } from '../../lib/cn'
const SIZES = { sm: 'size-9 [&>svg]:size-4', md: 'size-12 [&>svg]:size-6', lg: 'size-14 [&>svg]:size-7' }
/** Square icon container. variant: dark | gold | light */
export default function IconBox({ icon: Icon, variant = 'dark', size = 'md', className }) {
  const v = { dark: 'bg-ink-900 text-gold-400', gold: 'gold-gradient text-ink-900', light: 'bg-gold-50 text-gold-700' }[variant]
  return <span className={cn('grid shrink-0 place-items-center rounded-2xl', SIZES[size], v, className)}><Icon /></span>
}
