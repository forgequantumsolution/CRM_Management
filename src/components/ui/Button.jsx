import { Button as AntButton } from 'antd'
import { useNavigate } from 'react-router-dom'
import { cn } from '../../lib/cn'

// Brand variants mapped to antd's color/variant API.
const VARIANTS = {
  primary: { type: 'primary' },
  dark: { color: 'default', variant: 'solid' },
  outline: { color: 'primary', variant: 'outlined' },
  outlineLight: { ghost: true, className: '!border-white/25 !text-white hover:!border-gold-400 hover:!text-gold-300' },
  ghost: { type: 'text' },
  danger: { type: 'primary', danger: true },
  link: { type: 'link' },
}
const SIZES = { sm: 'small', md: 'middle', lg: 'large' }

/**
 * Brand button on top of antd Button.
 * Props: variant (primary | dark | outline | outlineLight | ghost | danger | link), size (sm | md | lg),
 * leftIcon / rightIcon (component), loading, fullWidth, to (router path), href, plus any antd Button prop.
 * `as={Link}` is accepted for backwards compatibility and behaves like `to`.
 */
export default function Button({ as, to, variant = 'primary', size = 'md', leftIcon: Left, rightIcon: Right, fullWidth, className, type, children, onClick, ...props }) {
  const navigate = useNavigate()
  const v = VARIANTS[variant] || VARIANTS.primary
  const route = to && (as || !props.href) ? to : null
  const Icon = Left || Right
  return (
    <AntButton
      {...v}
      {...props}
      htmlType={type === 'submit' ? 'submit' : type === 'reset' ? 'reset' : 'button'}
      size={SIZES[size]}
      block={fullWidth}
      icon={Icon ? <Icon className="size-4" /> : undefined}
      iconPlacement={Right && !Left ? 'end' : 'start'}
      href={route ? (props.target ? to : undefined) : props.href}
      onClick={(e) => {
        if (route && !props.target) { e.preventDefault(); navigate(route) }
        onClick?.(e)
      }}
      className={cn(v.className, className)}
    >
      {children}
    </AntButton>
  )
}
