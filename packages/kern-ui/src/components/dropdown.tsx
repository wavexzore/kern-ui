import { Fragment, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'
import { useOverlay } from '../lib/overlay/use-overlay'
import { ensureOverlayRoot } from '../lib/overlay/overlay-root'
import { OverlayBoundary } from '../lib/overlay/boundary'
import { compose, withPermission } from '../lib/overlay/middleware'
import type { Align } from '../lib/overlay/ports'

export type DropdownItem = {
  id: string
  label: string
  icon?: ReactNode
  danger?: boolean
  disabled?: boolean
  disabledReason?: string
  visible?: boolean
  keepOpen?: boolean
}
export type DropdownProps = {
  trigger: ReactElement
  items: DropdownItem[]
  onSelect?: (item: DropdownItem) => void
  label?: string
  align?: Align
  sideOffset?: number
  collisionPadding?: number
  disabled?: boolean
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}
export function Dropdown({
  trigger, items, onSelect, label = '更多操作', align = 'start', sideOffset = 4, collisionPadding = 8,
  disabled, open, defaultOpen, onOpenChange,
}: DropdownProps) {
  const ov = useOverlay({
    tier: 'menu', role: 'menu', label, align, offset: sideOffset, collisionPadding,
    modal: false, disabled, open, defaultOpen, onOpenChange,
  })
  const { Root, Trigger, Surface } = ov.adapter
  const Portal = ov.adapter.Portal!
  const Item = ov.adapter.Item!
  const Separator = ov.adapter.Separator!
  const host = ensureOverlayRoot()
  const child = isValidElement(trigger)
    ? cloneElement(trigger as ReactElement<Record<string, unknown>>, { ...ov.triggerProps, ref: ov.triggerRef })
    : trigger
  const filter = compose<DropdownItem>(withPermission<DropdownItem>())
  const visible = filter({ dto: ov.dto, items, labels: {} }).items
  return (
    <Root open={ov.open} onOpenChange={(v: boolean) => (v ? ov.show('trigger') : ov.hide('program'))} modal={false}>
      <Trigger asChild>{child}</Trigger>
      <Portal container={host ?? undefined}>
        <Surface
            ref={ov.surfaceRef} dto={ov.dto} z={ov.z} a11y={ov.a11y} dismissible={ov.dismissible}
            onEscape={ov.onEscape} onOutside={ov.onOutside} onPlaced={ov.onPlaced} onMotionEnd={() => undefined}
            className="kern-menu" style={{ zIndex: ov.z }}
          >
            <OverlayBoundary>
            {visible.map((item, i) => (
              <Fragment key={item.id}>
                {i > 0 && item.danger && !visible[i - 1].danger ? <Separator className="kern-menu__sep" /> : null}
                <Item
                  className="kern-menu__item"
                  data-danger={item.danger || undefined}
                  disabled={item.disabled}
                  textValue={item.label}
                  aria-label={item.label}
                  aria-describedby={item.disabledReason ? `dd-${item.id}-reason` : undefined}
                  onSelect={(e: Event) => {
                    if (item.disabled) return
                    if (item.keepOpen) e.preventDefault()
                    onSelect?.(item)
                  }}
                >
                  {item.icon}{item.label}
                  {item.disabledReason ? <span id={`dd-${item.id}-reason`} className="kern-sr-only">{item.disabledReason}</span> : null}
                </Item>
              </Fragment>
            ))}
            </OverlayBoundary>
          </Surface>
      </Portal>
    </Root>
  )
}
