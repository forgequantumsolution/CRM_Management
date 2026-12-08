import { twMerge } from 'tailwind-merge'

// Join class names, skip falsy values, and resolve Tailwind conflicts so a caller's
// className always overrides a component's defaults: cn('bg-white p-5', 'bg-ink-900') -> 'p-5 bg-ink-900'
export const cn = (...classes) => twMerge(classes.filter(Boolean).join(' '))
