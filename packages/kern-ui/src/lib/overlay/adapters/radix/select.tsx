import * as Select from '@radix-ui/react-select'
import { forwardRef } from 'react'
import type { SurfaceProps, TierAdapter } from '../../ports'

const Surface = forwardRef<HTMLDivElement, SurfaceProps>(function SelectSurface(
  { dto, z, a11y, onEscape, onOutside, children, style, className },
  ref,
) {
  return (
    <Select.Content
      ref={ref}
      {...a11y}
      position="popper"
      sideOffset={dto.offset}
      collisionPadding={dto.collisionPadding}
      className={className}
      style={{ zIndex: z, ...style }}
      onEscapeKeyDown={() => onEscape()}
      onPointerDownOutside={() => onOutside('pointer')}
    >
      {children}
    </Select.Content>
  )
})

export const selectAdapter: TierAdapter = {
  Root: Select.Root,
  Trigger: Select.Trigger,
  Portal: Select.Portal,
  Surface,
  Item: Select.Item,
  Separator: Select.Separator,
  Label: Select.Label,
  Group: Select.Group,
  Value: Select.Value,
  Icon: Select.Icon,
  Viewport: Select.Viewport,
  ItemText: Select.ItemText,
  ItemIndicator: Select.ItemIndicator,
}
