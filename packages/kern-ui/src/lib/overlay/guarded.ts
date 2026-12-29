import { useCallback, useEffect, useRef } from 'react'

/** 3 次连续异常后固定静态；滚动合并到 1 帧 1 次。 */
export function useGuardedPosition(onPlaced: () => void) {
  const fails = useRef(0)
  const frame = useRef(0)
  const degraded = useRef(false)
  useEffect(() => () => { if (frame.current) cancelAnimationFrame(frame.current) }, [])
  const report = useCallback((failed: boolean) => {
    if (failed) fails.current += 1
    else fails.current = 0
    if (fails.current >= 3) degraded.current = true
  }, [])
  const schedule = useCallback((fn: () => void) => {
    if (frame.current) return
    frame.current = requestAnimationFrame(() => { frame.current = 0; fn() })
  }, [])
  return { report, schedule, degraded: degraded.current, placed: onPlaced }
}

/** 把取数 Promise 收敛为 seq + AbortController，过期结果直接丢。 */
export function createGuardedInvoke() {
  let seq = 0
  return {
    async run<T>(task: (signal: AbortSignal, isLatest: () => boolean) => Promise<T>): Promise<T | undefined> {
      const id = ++seq
      const controller = new AbortController()
      try {
        return await task(controller.signal, () => id === seq)
      } catch (e) {
        if ((e as Error).name === 'AbortError') return undefined
        throw e
      }
    },
    cancel() { seq += 1 },
    get signal() { return undefined },
  }
}
