import { createContext, useCallback, useContext, useEffect, useMemo } from 'react'
import { App } from 'antd'

/**
 * App-wide feedback built on antd's App context: const { toast, confirm, notify } = useUI()
 *   toast('Saved') / toast('Failed', 'error')         -> antd message
 *   await confirm({ title, message, danger })          -> antd Modal.confirm, resolves true/false
 */
const UIContext = createContext(null)

export function UIProvider({ children }) {
  const { message, modal, notification } = App.useApp()

  const toast = useCallback((text, type = 'success') => message.open({ type, content: text, duration: 3 }), [message])
  const notify = useCallback((title, description, type = 'info') => notification[type]({ title, description, placement: 'bottomRight' }), [notification])
  const confirm = useCallback(({ title = 'Are you sure?', message: content, confirmLabel = 'Confirm', danger = false }) =>
    new Promise((resolve) => {
      modal.confirm({
        title, content, okText: confirmLabel, cancelText: 'Cancel', centered: true,
        okButtonProps: danger ? { danger: true, type: 'primary' } : { color: 'default', variant: 'solid' },
        onOk: () => resolve(true), onCancel: () => resolve(false),
      })
    }), [modal])

  // Any un-caught service error (permission denied, validation) surfaces as a toast instead of failing silently.
  useEffect(() => {
    const onReject = (e) => {
      const err = e.reason
      if (err && ['ForbiddenError', 'ValidationError'].includes(err.name)) { e.preventDefault(); message.open({ type: 'error', content: err.message, duration: 4 }) }
    }
    window.addEventListener('unhandledrejection', onReject)
    return () => window.removeEventListener('unhandledrejection', onReject)
  }, [message])

  const value = useMemo(() => ({ toast, confirm, notify }), [toast, confirm, notify])
  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useUI = () => useContext(UIContext)
