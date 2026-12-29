import type { OverlayTier, TierAdapter } from './ports'
import { dialogAdapter } from './adapters/radix/dialog'
import { menuAdapter } from './adapters/radix/menu'
import { popoverAdapter } from './adapters/radix/popover'
import { selectAdapter } from './adapters/radix/select'
import { tooltipAdapter } from './adapters/radix/tooltip'
import { UnsupportedCombination } from './errors'

export type Engine = 'radix'

const table: Record<Engine, Record<OverlayTier, TierAdapter>> = {
  radix: {
    hint: tooltipAdapter,
    popover: popoverAdapter,
    menu: menuAdapter,
    select: selectAdapter,
    modal: dialogAdapter,
  },
}

export function resolveAdapter(tier: OverlayTier, engine: Engine = 'radix'): TierAdapter {
  const adapter = table[engine]?.[tier]
  if (!adapter) throw new UnsupportedCombination(`no adapter for ${engine}/${tier}`)
  return adapter
}

export function resolve(engine: Engine = 'radix') {
  return (tier: OverlayTier) => ({ adapter: resolveAdapter(tier, engine) })
}
