import * as Tooltip from '@radix-ui/react-tooltip'
import { forwardRef } from 'react'
import type { SurfaceProps, TierAdapter } from '../../ports'

const physicalSide = { top: 'top', bottom: 'bottom', start: 'left', end: 'right' } as const

const Surface = forwardRef<HTMLDivElement, SurfaceProps>(function TooltipSurface(
  { dto, z, a11y, onOutside, children, style, className },
  ref,
) {
  return (
    <Tooltip.Content
      ref={ref}
      className={className}
      {...a11y}
      role="tooltip"
      side={physicalSide[dto.side]}
      align={dto.align}
      sideOffset={dto.offset}
      collisionPadding={dto.collisionPadding}
      style={{ zIndex: z, ...style }}
      onPointerDownOutside={() => onOutside('pointer')}
    >
      {children}
    </Tooltip.Content>
  )
})

export const tooltipAdapter: TierAdapter = {
  Root: Tooltip.Root,
  Trigger: Tooltip.Trigger,
  Portal: Tooltip.Portal,
  Surface,
}

export const TooltipProvider = Tooltip.Provider
