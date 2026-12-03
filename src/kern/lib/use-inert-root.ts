import { useEffect } from 'react'

const counts = new WeakMap<HTMLElement, number>()

/** Marks the app root inert while a portalled modal layer is open. */
export function useInertRoot(active: boolean) {
  useEffect(() => {
    if (!active) return
    const root = document.getElementById('root')
    if (!root) return
    const count = (counts.get(root) ?? 0) + 1
    counts.set(root, count)
    const previous = root.inert
    root.inert = true
    return () => {
      const next = (counts.get(root) ?? 1) - 1
      counts.set(root, next)
      if (next <= 0) root.inert = previous
    }
  }, [active])
}
