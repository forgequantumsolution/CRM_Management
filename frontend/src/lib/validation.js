/**
 * Schema validation for DynamicForm. Rules come from the field config:
 * required, min, max, minLength, maxLength, pattern, patternMessage, validate(value, values) -> string|undefined
 */
const isEmpty = (v) => v == null || v === '' || (Array.isArray(v) && v.length === 0)

const BUILTIN = {
  email: { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
  tel: { pattern: /^[+\d][\d\s-]{7,15}$/, message: 'Enter a valid phone number' },
  url: { pattern: /^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/\S*)?$/i, message: 'Enter a valid URL' },
}

/** Is a field visible given current values? showIf: { field, equals | in | notEquals | truthy } */
export function isVisible(field, values) {
  const c = field.showIf
  if (!c) return true
  const v = values[c.field]
  if ('equals' in c) return v === c.equals
  if ('notEquals' in c) return v !== c.notEquals
  if ('in' in c) return c.in.includes(v)
  if ('truthy' in c) return Boolean(v) === c.truthy
  return true
}

export function validateField(field, value, values) {
  if (!isVisible(field, values) || field.readOnly) return undefined
  if (field.required && (isEmpty(value) || (field.type === 'checkbox' && !value))) return field.type === 'checkbox' ? 'Please tick this box to continue' : `${field.label} is required`
  if (isEmpty(value)) return undefined
  const b = BUILTIN[field.type]
  if (b && !b.pattern.test(String(value))) return b.message
  if (field.pattern && !new RegExp(field.pattern).test(String(value))) return field.patternMessage || `${field.label} is invalid`
  if (['number', 'currency'].includes(field.type)) {
    const n = Number(value)
    if (Number.isNaN(n)) return `${field.label} must be a number`
    if (field.min != null && n < field.min) return `${field.label} must be at least ${field.min}`
    if (field.max != null && n > field.max) return `${field.label} must be at most ${field.max}`
  }
  if (field.minLength && String(value).length < field.minLength) return `${field.label} must be at least ${field.minLength} characters`
  if (field.maxLength && String(value).length > field.maxLength) return `${field.label} must be at most ${field.maxLength} characters`
  if (field.type === 'lineItems' && field.required && !value.some((r) => Object.values(r).some((x) => !isEmpty(x)))) return `Add at least one ${field.itemLabel || 'item'}`
  return field.validate?.(value, values)
}

export function validateForm(fields, values) {
  const errors = {}
  for (const f of fields) {
    const e = validateField(f, values[f.name], values)
    if (e) errors[f.name] = e
  }
  return errors
}

export const allFields = (schema) => schema.sections.flatMap((s) => s.fields)
