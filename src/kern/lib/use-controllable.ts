import { useCallback, useState } from 'react'

export function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (v: T) => void) {
  const [inner, setInner] = useState<T>(defaultValue)
  const controlled = value !== undefined
  const current = controlled ? value : inner
  const set = useCallback((next: T) => {
    if (!controlled) setInner(next)
    onChange?.(next)
  }, [controlled, onChange])
  return [current, set] as const
}
