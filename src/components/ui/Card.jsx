import { Card as AntCard } from 'antd'
import { cn } from '../../lib/cn'

/** antd Card with brand shadow. `padding={false}` removes body padding. `action` renders in the header. */
export default function Card({ title, subtitle, action, padding = true, className, children, bodyClassName, ...props }) {
  return (
    <AntCard
      variant="borderless"
      className={cn('shadow-[0_4px_20px_-12px_rgba(0,0,0,0.12)] ring-1 ring-black/[0.06]', className)}
      title={title && (
        <div className="py-0.5">
          <div className="text-[14px] font-semibold leading-tight">{title}</div>
          {subtitle && <div className="mt-0.5 text-xs font-normal leading-tight text-neutral-500">{subtitle}</div>}
        </div>
      )}
      extra={action}
      styles={{ body: { padding: padding ? 18 : 0 }, header: { borderBottom: '1px solid rgba(0,0,0,0.05)', minHeight: 48, paddingInline: 18 } }}
      classNames={{ body: bodyClassName }}
      {...props}
    >
      {children}
    </AntCard>
  )
}
