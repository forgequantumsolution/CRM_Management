import { Modal as AntModal } from 'antd'

const WIDTHS = { sm: 420, md: 560, lg: 760 }

/** antd Modal with brand defaults. Controlled via `open` / `onClose`. Pass `footer` JSX or null. */
export default function Modal({ open, onClose, title, footer = null, size = 'md', children }) {
  return <AntModal open={open} onCancel={onClose} title={title} footer={footer} width={WIDTHS[size]} centered destroyOnHidden>{children}</AntModal>
}
