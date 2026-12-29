import { useCallback, useRef, useState } from 'react'

/** 确认编排：只结算一次、busy 锁、失败保留文案。Modal 与 Popconfirm 共用。 */
export function useAsyncConfirm(onConfirm?: () => void | Promise<void>) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string>()
  const settled = useRef(false)
  const running = useRef(false)
  const run = useCallback(async (fallback = 'Action failed') => {
    if (settled.current || running.current) return true as const
    running.current = true
    if (!onConfirm) { running.current = false; settled.current = true; return true as const }
    setBusy(true)
    setError(undefined)
    try {
      await onConfirm()
      settled.current = true
      return true as const
    } catch (e) {
      const message = e instanceof Error ? e.message : fallback
      setError(message)
      return message
    } finally {
      running.current = false
      setBusy(false)
    }
  }, [onConfirm])
  const reset = useCallback(() => { settled.current = false; running.current = false; setError(undefined); setBusy(false) }, [])
  return { busy, error, run, reset }
}
