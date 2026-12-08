import { Checkbox, DatePicker, Form, Input, InputNumber, Radio, Rate, Select, Switch, TimePicker } from 'antd'
import { useField, useFormikContext } from 'formik'
import dayjs from 'dayjs'
import { cn } from '../../lib/cn'
import { FileUpload, LineItems, LocationCapture, OcrUpload } from './controls'

// Grid span by field type: the form grid is 1 / 2 / 3 columns (mobile / md / xl).
const FULL = 'md:col-span-2 xl:col-span-3'
const SPAN = { textarea: FULL, lineItems: FULL, ocr: FULL, location: FULL, multiselect: 'md:col-span-2' }
const spanFor = (field, optionCount) => {
  if (field.span === 'full') return FULL
  if (field.span === 'half') return ''
  if (field.type === 'radio') return optionCount > 3 ? 'md:col-span-2' : ''
  return SPAN[field.type] || ''
}
const toOptions = (opts) => opts.map((o) => (typeof o === 'object' ? o : { value: o, label: String(o) }))

/**
 * One schema field bound to Formik state and rendered with antd.
 * Supported types: text, email, tel, url, number, currency, percent, textarea, select, multiselect, radio,
 * checkbox, switch, date, time, rating, file, location, lineItems, ocr.
 */
export default function FormikField({ field, resolveOptions, disabled }) {
  const [, meta, helpers] = useField(field.name)
  const { setValues, submitCount } = useFormikContext()
  const value = meta.value
  const showError = (meta.touched || submitCount > 0) && meta.error
  const isDisabled = disabled || field.readOnly
  const set = (v) => { helpers.setValue(v); helpers.setTouched(true, false) }
  const touch = () => helpers.setTouched(true)
  const status = showError ? 'error' : undefined
  const id = `f-${field.name}`
  const common = { id, disabled: isDisabled, status, onBlur: touch, placeholder: field.placeholder }

  let control
  switch (field.type) {
    case 'textarea': control = <Input.TextArea {...common} value={value} onChange={(e) => set(e.target.value)} autoSize={{ minRows: field.rows || 3, maxRows: 10 }} />; break
    case 'select':
      control = <Select {...common} className="w-full" allowClear showSearch={{ optionFilterProp: 'label' }} placeholder={field.placeholder || 'Select…'} value={value === '' ? undefined : value} onChange={(v) => set(v ?? '')} options={toOptions(resolveOptions(field))} />; break
    case 'multiselect':
      control = <Select {...common} mode="multiple" className="w-full" allowClear placeholder={field.placeholder || 'Select one or more…'} value={value || []} onChange={set} options={toOptions(resolveOptions(field))} />; break
    case 'radio':
      control = <Radio.Group disabled={isDisabled} value={value} onChange={(e) => set(e.target.value)} optionType="button" buttonStyle="solid" options={toOptions(resolveOptions(field))} className="flex flex-wrap [&_.ant-radio-button-wrapper]:!mb-1" />; break
    case 'checkbox': control = <Checkbox id={id} disabled={isDisabled} checked={!!value} onChange={(e) => set(e.target.checked)}>{field.description || field.label}</Checkbox>; break
    case 'switch':
      control = <div className="flex items-center gap-3"><Switch id={id} disabled={isDisabled} checked={!!value} onChange={set} />{field.description && <span className="text-sm text-neutral-600">{field.description}</span>}</div>; break
    case 'rating': control = <Rate disabled={isDisabled} count={field.max || 5} value={value || 0} onChange={set} />; break
    case 'date': control = <DatePicker {...common} className="w-full" format="DD MMM YYYY" value={value ? dayjs(value) : null} onChange={(d) => set(d ? d.format('YYYY-MM-DD') : '')} />; break
    case 'time': control = <TimePicker {...common} className="w-full" format="hh:mm A" use12Hours minuteStep={5} needConfirm={false} value={value ? dayjs(value, 'HH:mm') : null} onChange={(t) => set(t ? t.format('HH:mm') : '')} />; break
    case 'number':
    case 'currency':
    case 'percent':
      control = <InputNumber {...common} className="!w-full" min={field.min} max={field.max} step={field.step}
        prefix={field.type === 'currency' ? '₹' : undefined} suffix={field.type === 'percent' ? '%' : field.unit}
        formatter={field.type === 'currency' ? (v) => (v === '' || v == null ? '' : Number(v).toLocaleString('en-IN')) : undefined}
        parser={field.type === 'currency' ? (v) => v.replace(/[^\d.]/g, '') : undefined}
        value={value === '' ? null : value} onChange={(v) => set(v ?? '')} />; break
    case 'file': control = <FileUpload value={value} onChange={set} accept={field.accept} disabled={isDisabled} status={status} />; break
    case 'ocr': control = <OcrUpload value={value} onChange={set} setValues={setValues} disabled={isDisabled} />; break
    case 'location': control = <LocationCapture value={value} onChange={set} disabled={isDisabled} />; break
    case 'lineItems': control = <LineItems field={field} value={value || []} setValue={set} resolveOptions={resolveOptions} disabled={isDisabled} />; break
    case 'email': control = <Input {...common} type="email" value={value} onChange={(e) => set(e.target.value)} autoComplete="off" />; break
    case 'tel': control = <Input {...common} type="tel" value={value} onChange={(e) => set(e.target.value)} autoComplete="off" />; break
    default: control = <Input {...common} value={value} onChange={(e) => set(e.target.value)} autoComplete="off" />
  }

  return (
    <div className={cn(spanFor(field, field.options?.length || 0), 'min-w-0')} data-field={field.name}>
      <Form.Item
        label={field.type === 'checkbox' ? undefined : field.label}
        htmlFor={id}
        required={field.required}
        validateStatus={status}
        help={showError ? meta.error : field.help}
        className="!mb-0"
      >
        {control}
      </Form.Item>
    </div>
  )
}
