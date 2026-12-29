import { cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'
import { useOverlay } from '../lib/overlay/use-overlay'
import { ensureOverlayRoot } from '../lib/overlay/overlay-root'
import { OverlayBoundary } from '../lib/overlay/boundary'
import { useOverlayProviderPresent } from '../lib/overlay/provider'
import { TooltipProvider } from '../lib/overlay/adapters/radix/tooltip'
import type { Side } from '../lib/overlay/ports'

export type TooltipProps = {
  trigger: ReactElement
  content: ReactNode
  side?: Side
  delay?: number
  disabled?: boolean
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}
export function Tooltip({ trigger, content, side = 'top', delay = 400, disabled, open, defaultOpen, onOpenChange }: TooltipProps) {
  const ov = useOverlay({ tier: 'hint', role: 'tooltip', side, offset: 6, collisionPadding: 8, disabled, open, defaultOpen, onOpenChange })
  const { Root, Trigger, Surface } = ov.adapter
  const Portal = ov.adapter.Portal!
  const child = isValidElement(trigger)
    ? cloneElement(trigger as ReactElement<Record<string, unknown>>, { ...ov.triggerProps, ref: ov.triggerRef, 'aria-describedby': ov.triggerProps['aria-describedby'] })
    : trigger
  const host = ensureOverlayRoot()
  const inProvider = useOverlayProviderPresent()
  const tree = (
    <Root open={ov.open} onOpenChange={(v: boolean) => (v ? ov.show('hover') : ov.hide('program'))} delayDuration={delay} modal={false}>
      <Trigger asChild>{child}</Trigger>
      <Portal container={host ?? undefined}>
        <Surface ref={ov.surfaceRef} {...ov} dto={ov.dto} z={ov.z} a11y={ov.a11y} className="kern-tooltip" style={{ zIndex: ov.z }}>
            <OverlayBoundary>{content}</OverlayBoundary>
        </Surface>
      </Portal>
    </Root>
  )
  return inProvider ? tree : <TooltipProvider delayDuration={delay} skipDelayDuration={300}>{tree}</TooltipProvider>
}
