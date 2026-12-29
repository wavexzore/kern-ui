import type { LayerPort, OverlayTier } from './ports'

type Entry = { id: number; tier: OverlayTier }
let seq = 0
const stack: Entry[] = []
let warned = false

export const layerPort: LayerPort = {
  push(tier) {
    if (stack.length >= 5 && !warned) {
      warned = true
      console.warn('[kern] overlay depth exceeds 5; z keeps increasing')
    }
    const entry = { id: ++seq, tier }
    stack.push(entry)
    const z = 10 * stack.length
    return {
      z,
      dispose() {
        const i = stack.findIndex((e) => e.id === entry.id)
        if (i >= 0) stack.splice(i, 1)
      },
    }
  },
}

export function currentDepth() { return stack.length }
export function resetLayersForTest() { stack.length = 0; warned = false; seq = 0 }
