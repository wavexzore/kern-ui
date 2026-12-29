import * as Popover from '@radix-ui/react-popover'
import { forwardRef } from 'react'
import type { TierAdapter } from '../../ports'
import type { SurfaceProps } from '../../ports'

const physicalSide = { top: 'top', bottom: 'bottom', start: 'left', end: 'right' } as const

const Surface = forwardRef<HTMLDivElement, SurfaceProps>(function PopoverSurface(
  { dto, z, a11y, dismissible, onEscape, onOutside, onOpenAutoFocus, children, style, className },
  ref,
) {
  return (
    <Popover.Content
      ref={ref}
      className={className}
      {...a11y}
      side={physicalSide[dto.side]}
      align={dto.align}
      sideOffset={dto.offset}
      collisionPadding={dto.collisionPadding}
      avoidCollisions={dto.collision !== 'none'}
      style={{ zIndex: z, ...style }}
      onEscapeKeyDown={() => onEscape()}
      onPointerDownOutside={() => { if (dismissible) onOutside('pointer') }}
      onFocusOutside={() => { if (dismissible) onOutside('focus-out') }}
      onOpenAutoFocus={onOpenAutoFocus as never}
    >
      {children}
    </Popover.Content>
  )
})

export const popoverAdapter: TierAdapter = {
  Root: Popover.Root,
  Trigger: Popover.Trigger,
  Anchor: Popover.Anchor,
  Portal: Popover.Portal,
  Surface,
}
