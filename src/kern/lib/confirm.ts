export type ConfirmOptions = {
  title: string; description?: string; confirmText?: string; cancelText?: string
  danger?: boolean; onConfirm?: () => Promise<void>
}
type State = { options: ConfirmOptions; resolve: (v: boolean) => void; busy: boolean; error?: string } | null
type Pending = { options: ConfirmOptions; resolve: (v: boolean) => void }
let state: State = null
const queue: Pending[] = []
const listeners = new Set<(s: State) => void>()
let warned = false

function emit() { listeners.forEach((l) => l(state)) }
function openNext() {
  if (state || !queue.length) return
  const next = queue.shift() as Pending
  state = { options: next.options, resolve: next.resolve, busy: false }
  emit()
}
export function confirm(options: ConfirmOptions): Promise<boolean> {
  return new Promise((resolve) => {
    if (!listeners.size) {
      if (!warned) { warned = true; console.warn('[kern] ConfirmProvider is not mounted') }
      resolve(false)
      return
    }
    queue.push({ options, resolve })
    openNext()
  })
}
export function subscribeConfirm(fn: (s: State) => void) {
  listeners.add(fn); fn(state)
  return () => {
    listeners.delete(fn)
    if (listeners.size) return
    state?.resolve(false)
    queue.splice(0).forEach((p) => p.resolve(false))
    state = null
  }
}
export function setConfirmBusy(busy: boolean, error?: string) { if (state) { state = { ...state, busy, error }; emit() } }
export function closeConfirm(v: boolean) {
  if (!state) return
  const done = state.resolve
  state = null
  done(v)
  emit()
  openNext()
}
export function getConfirm() { return state }
