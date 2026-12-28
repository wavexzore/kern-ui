export type ToastType = 'success' | 'error' | 'warning' | 'info'
export type ToastOptions = { duration?: number; id?: string }
export type ToastItem = { id: string; type: ToastType; message: string; duration: number; createdAt: number }

let seq = 0
let items: ToastItem[] = []
const listeners = new Set<(items: ToastItem[]) => void>()
let warned = false
let max = 3

function emit() { listeners.forEach((l) => l([...items])) }
function push(type: ToastType, message: string, opts: ToastOptions = {}) {
  if (!listeners.size && !warned) { warned = true; console.warn('[kern] ToastProvider is not mounted') }
  const id = opts.id ?? `t${++seq}`
  const duration = opts.duration ?? 3600
  const existing = items.find((i) => i.id === id)
  items = existing ? items.map((i) => (i.id === id ? { ...i, type, message, duration, createdAt: Date.now() } : i)) : [...items, { id, type, message, duration, createdAt: Date.now() }].slice(-max)
  emit()
  return id
}

export const toast = {
  success: (m: string, o?: ToastOptions) => push('success', m, o),
  error: (m: string, o?: ToastOptions) => push('error', m, o),
  warning: (m: string, o?: ToastOptions) => push('warning', m, o),
  info: (m: string, o?: ToastOptions) => push('info', m, o),
  dismiss(id: string) { items = items.filter((i) => i.id !== id); emit() },
}

export function setToastMax(n: number) { max = Math.max(1, Math.min(5, n)) }

export function subscribeToast(fn: (items: ToastItem[]) => void) {
  listeners.add(fn)
  fn([...items])
  return () => { listeners.delete(fn) }
}
