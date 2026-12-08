import { Input as AntInput, Select as AntSelect } from 'antd'

/**
 * Standalone labelled controls on antd (for use outside DynamicForm, e.g. toolbars and builders).
 * Inside forms, prefer DynamicForm / FormikField so validation is handled for you.
 */
const Label = ({ label, htmlFor }) => label ? <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-ink-700">{label}</label> : null

export function Input({ label, hint, error, icon: Icon, className, id, ...props }) {
  return (
    <div className={className}>
      <Label label={label} htmlFor={id} />
      <AntInput id={id} status={error ? 'error' : undefined} prefix={Icon ? <Icon className="size-4 text-neutral-400" /> : undefined} {...props} />
      {error ? <p className="mt-1 text-xs text-red-600">{error}</p> : hint && <p className="mt-1 text-xs text-neutral-500">{hint}</p>}
    </div>
  )
}

/** options: string[] or { value, label }[]. onChange receives the value (antd style). */
export function Select({ label, options = [], className, id, ...props }) {
  return (
    <div className={className}>
      <Label label={label} htmlFor={id} />
      <AntSelect id={id} className="w-full" options={options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o))} {...props} />
    </div>
  )
}

export function Textarea({ label, className, id, ...props }) {
  return (
    <div className={className}>
      <Label label={label} htmlFor={id} />
      <AntInput.TextArea id={id} autoSize={{ minRows: 3 }} {...props} />
    </div>
  )
}
