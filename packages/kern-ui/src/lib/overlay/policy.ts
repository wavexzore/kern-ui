import type { Engine } from './registry'
import { resolve } from './registry'
import type { OverlayTier } from './ports'

export type PolicyResult = { adapter: ReturnType<ReturnType<typeof resolve>>['adapter']; degradedFrom?: Engine }

/** 本期只有 radix；native 二期接入后在这里做能力判定与降级。 */
export function resolvePolicy(tier: OverlayTier, _engine: Engine = 'radix'): PolicyResult {
  const { adapter } = resolve('radix')(tier)
  return { adapter }
}
