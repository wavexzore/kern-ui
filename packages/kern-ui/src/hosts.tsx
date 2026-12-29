import { useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { Trigger } from './components/trigger'
import { Modal } from './components/modal'
import { closeConfirm, getConfirm, setConfirmBusy, subscribeConfirm } from './lib/confirm'
import { setToastMax, subscribeToast, toast, type ToastItem } from './lib/toast'
import { useKern } from './provider'
import { useAsyncConfirm } from './lib/confirm-core'
import { ensureOverlayRoot } from './lib/overlay/overlay-root'

export type ToastProviderProps = { children: ReactNode; max?: number }

export function ToastProvider({ children, max = 3 }: ToastProviderProps) {
  const { labels } = useKern()
  const [items, setItems] = useState<ToastItem[]>([])
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    setToastMax(max)
    return () => setToastMax(3)
  }, [max])
  useEffect(() => {
    const un = subscribeToast(setItems)
    return () => { un() }
  }, [])
  useEffect(() => {
    if (paused) return
    const timers = items.map((item) => window.setTimeout(() => toast.dismiss(item.id), item.duration))
    return () => timers.forEach(clearTimeout)
  }, [items, paused])
  const region = (
    <div className="kern-toast-region" role="presentation" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
        {items.map((item) => (
          <div key={item.id} className="kern-toast" data-type={item.type} role={item.type === 'error' ? 'alert' : 'status'} aria-atomic="true">
            <span className="kern-toast__msg">{item.message}</span>
            <button type="button" aria-label={labels.close} onClick={() => toast.dismiss(item.id)}><X size={14} /></button>
          </div>
        ))}
    </div>
  )
  const host = ensureOverlayRoot()
  return (
    <>
      {children}
      {host ? createPortal(region, host) : region}
    </>
  )
}

export function ConfirmProvider({ children }: { children: ReactNode }) {
  const { labels } = useKern()
  const [state, setState] = useState(getConfirm())
  useEffect(() => subscribeConfirm(setState), [])
  const opts = state?.options
  const async = useAsyncConfirm(opts?.onConfirm)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { async.reset() }, [state?.options])
  return (
    <>
      {children}
      <Modal
        open={!!state}
        onOpenChange={(open: boolean) => { if (!open && !state?.busy) closeConfirm(false) }}
        title={opts?.title ?? ''}
        description={opts?.description}
        size="md"
        busy={state?.busy}
        footer={
          <>
            <Trigger variant="default" onClick={() => closeConfirm(false)}>{opts?.cancelText ?? labels.cancel}</Trigger>
            <Trigger
              variant={opts?.danger ? 'danger' : 'primary'}
              emphasis={opts?.danger ? 'solid' : undefined}
              loading={state?.busy}
              onClick={async () => {
                if (!opts?.onConfirm) { closeConfirm(true); return }
                setConfirmBusy(true)
                const result = await async.run(labels.confirmFailed)
                if (result === true) closeConfirm(true)
                else setConfirmBusy(false, result)
              }}
            >{opts?.confirmText ?? labels.ok}</Trigger>
          </>
        }
      >
        {state?.error || async.error ? <p className="kern-form-field__error" role="alert">{state?.error ?? async.error}</p> : null}
      </Modal>
    </>
  )
}
