import * as Menu from '@radix-ui/react-dropdown-menu'
import { forwardRef } from 'react'
import type { SurfaceProps, TierAdapter } from '../../ports'

const Surface = forwardRef<HTMLDivElement, SurfaceProps>(function MenuSurface(
  { dto, z, a11y, dismissible, onEscape, onOutside, children, style, className },
  ref,
) {
  return (
    <Menu.Content
      ref={ref}
      className={className}
      {...a11y}
      align={dto.align}
      sideOffset={dto.offset}
      collisionPadding={dto.collisionPadding}
      avoidCollisions={dto.collision !== 'none'}
      style={{ zIndex: z, ...style }}
      onEscapeKeyDown={() => { if (dismissible) onEscape() }}
      onPointerDownOutside={() => { if (dismissible) onOutside('pointer') }}
      onFocusOutside={() => { if (dismissible) onOutside('focus-out') }}
    >
      {children}
    </Menu.Content>
  )
})

export const menuAdapter: TierAdapter = {
  Root: Menu.Root,
  Trigger: Menu.Trigger,
  Portal: Menu.Portal,
  Surface,
  Item: Menu.Item,
  Separator: Menu.Separator,
  Label: Menu.Label,
  Group: Menu.Group,
}
