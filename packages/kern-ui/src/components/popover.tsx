import { cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'
import { useOverlay } from '../lib/overlay/use-overlay'
import { ensureOverlayRoot } from '../lib/overlay/overlay-root'
import { OverlayBoundary } from '../lib/overlay/boundary'
import type { Align, Side } from '../lib/overlay/ports'

export type PopoverProps = {
  trigger: ReactElement
  label?: string
  children: ReactNode
  side?: Side
  align?: Align
  sideOffset?: number
  collisionPadding?: number
  width?: 'auto' | 'anchor'
  modal?: boolean
  disabled?: boolean
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}
export function Popover({
  trigger, label, children, side = 'bottom', align = 'start', sideOffset = 6,
  collisionPadding = 8, width = 'auto', modal = false, disabled, open, defaultOpen, onOpenChange,
}: PopoverProps) {
  const ov = useOverlay({
    tier: 'popover', role: 'dialog', label, side, align, offset: sideOffset, collisionPadding,
    modal, width, disabled, open, defaultOpen, onOpenChange,
  })
  const { Root, Trigger, Surface } = ov.adapter
  const Portal = ov.adapter.Portal!
  const host = ensureOverlayRoot()
  const child = isValidElement(trigger)
    ? cloneElement(trigger as ReactElement<Record<string, unknown>>, { ...ov.triggerProps, ref: ov.triggerRef })
    : trigger
  return (
    <Root open={ov.open} onOpenChange={(v: boolean) => (v ? ov.show('trigger') : ov.hide('program'))} modal={modal}>
      <Trigger asChild>{child}</Trigger>
      <Portal container={host ?? undefined}>
        <Surface
            ref={ov.surfaceRef} dto={ov.dto} z={ov.z} a11y={ov.a11y} dismissible={ov.dismissible}
            onEscape={ov.onEscape} onOutside={ov.onOutside} onPlaced={ov.onPlaced} onMotionEnd={() => undefined}
            className={`kern-popover${width === 'anchor' ? ' kern-popover--trigger' : ''}`}
            style={{ zIndex: ov.z }}
          >
            <OverlayBoundary>
            {children}
            </OverlayBoundary>
          </Surface>
      </Portal>
    </Root>
  )
}
